import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { AsyncPipe } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { toObservable } from '@angular/core/rxjs-interop';
import { combineLatest } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { Product } from '../../models/product';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  selector: 'app-product-list',
  template: `
    <div class="container-fluid">
      <div class="text-center mb-5">
        <h1 class="display-4 fw-bold text-dark">
          Discover Goods from Your Neighborhood
        </h1>
        <p class="mt-4 fs-5 text-muted mx-auto" style="max-width: 42rem;">
          Fresh produce, handmade crafts, and unique items from the best local
          shops, delivered to you.
        </p>
      </div>

      <div class="row g-4 g-lg-5">
        <aside class="col-md-3">
          <div
            class="bg-white p-3 rounded shadow-sm sticky-top"
            style="top: 80px;"
          >
            <h2 class="h4 fw-semibold mb-4 text-secondary">
              Shop by Category
            </h2>
            @if (categories$ | async; as categories) {
              <div class="nav flex-column nav-pills">
                @for (category of categories; track category) {
                  <button
                    (click)="selectCategory(category)"
                    class="nav-link text-start"
                    [class.active]="category === selectedCategory()"
                    [class.text-dark]="category !== selectedCategory()"
                  >
                    {{ category }}
                  </button>
                }
              </div>
            }
          </div>
        </aside>

        <div class="col-md-9">
          <div class="mb-4 d-flex justify-content-end">
            <div class="d-flex align-items-center">
              <label for="sort-select" class="form-label me-2 mb-0"
                >Sort by:</label
              >
              <select
                id="sort-select"
                (change)="onSortChange($event)"
                class="form-select form-select-sm"
                style="width: auto;"
              >
                @for (option of sortOptions; track option.value) {
                  <option [value]="option.value">{{ option.label }}</option>
                }
              </select>
            </div>
          </div>

          @if (products$ | async; as products) {
            @if (products.length > 0) {
              <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
                @for (product of products; track product.id) {
                  <div class="col">
                    <app-product-card [product]="product"></app-product-card>
                  </div>
                }
              </div>
            } @else {
              <div
                class="d-flex flex-column align-items-center justify-content-center h-100 bg-white rounded shadow-sm p-5 text-center"
              >
                <p class="text-muted fs-5">
                  No products found in this category.
                </p>
              </div>
            }
          } @else {
            <div class="text-center p-5">
              <div class="spinner-border text-success" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  imports: [AsyncPipe, ProductCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent {
  private productService = inject(ProductService);
  private favoriteService = inject(FavoriteService);

  categories$ = this.productService.getCategories();
  selectedCategory = signal<string>('All');
  sortOrder = signal<string>('default');

  sortOptions = [
    { value: 'default', label: 'Default Sorting' },
    { value: 'favorites', label: 'Sort by Favorites' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
  ];

  private filterAndSort$ = combineLatest([
    toObservable(this.selectedCategory),
    toObservable(this.sortOrder),
  ]);

  products$ = this.filterAndSort$.pipe(
    switchMap(([category]) => this.productService.getProducts(category)),
    map((products) =>
      this.sortProducts(
        products,
        this.sortOrder(),
        this.favoriteService.favoritedIds()
      )
    )
  );

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  onSortChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.sortOrder.set(selectElement.value);
  }

  private sortProducts(
    products: Product[],
    sortOrder: string,
    favoritedIds: Set<number>
  ): Product[] {
    const sortedProducts = [...products];

    if (sortOrder === 'favorites') {
      return sortedProducts.sort((a, b) => {
        const aIsFavorite = favoritedIds.has(a.id);
        const bIsFavorite = favoritedIds.has(b.id);
        const favoriteSort = (bIsFavorite ? 1 : 0) - (aIsFavorite ? 1 : 0);
        if (favoriteSort !== 0) {
          return favoriteSort;
        }
        return a.id - b.id; // Maintain default order otherwise
      });
    }

    switch (sortOrder) {
      case 'price-asc':
        return sortedProducts.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sortedProducts.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return sortedProducts.sort((a, b) => a.id - b.id);
    }
  }
}
