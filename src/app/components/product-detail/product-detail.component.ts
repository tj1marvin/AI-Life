import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { FavoriteService } from '../../services/favorite.service';
import { switchMap } from 'rxjs';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-detail',
  template: `
    <div class="bg-white rounded shadow-lg p-4 p-md-5">
      @if (product(); as product) {
        <div class="row g-5">
          <div class="col-md-6">
            <img
              [src]="product.imageUrl"
              [alt]="product.name"
              class="img-fluid rounded shadow-sm"
            />
          </div>
          <div class="col-md-6 d-flex flex-column">
            <a
              routerLink="/products"
              class="text-success text-decoration-none small mb-4"
              >&larr; Back to Products</a
            >
            <div class="d-flex align-items-center mb-2">
              <h1 class="display-5 fw-bold text-dark me-3">
                {{ product.name }}
              </h1>
              <button
                (click)="favoriteService.toggleFavorite(product.id)"
                class="btn btn-outline-danger btn-lg rounded-circle d-flex align-items-center justify-content-center p-0"
                style="width: 48px; height: 48px;"
                aria-label="Toggle favorite"
                title="Toggle favorite"
              >
                @if (isFavorited()) {
                  <i class="bi bi-heart-fill"></i>
                } @else {
                  <i class="bi bi-heart"></i>
                }
              </button>
            </div>
            <p class="fs-5 text-muted mt-2">
              From
              <span class="fw-semibold">{{ product.shop.name }}</span>
            </p>
            <p class="display-6 fw-bold text-success my-4">
              {{ product.price | currency }}
            </p>
            <p class="text-secondary lh-base">
              {{ product.description }}
            </p>
            <div class="mt-auto pt-4">
              <button
                (click)="addToCart(product)"
                class="w-100 btn btn-success btn-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      } @else {
        <div class="text-center p-5">
          <div class="spinner-border text-success" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      }
    </div>
  `,
  imports: [CurrencyPipe, RouterLink, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailComponent {
  id = input.required<string | number>();

  private productService = inject(ProductService);
  private cartService = inject(CartService);
  favoriteService = inject(FavoriteService);

  private productId$ = toObservable(this.id);

  product = toSignal(
    this.productId$.pipe(
      switchMap((id) => this.productService.getProductById(Number(id)))
    )
  );

  isFavorited = computed(() => {
    const p = this.product();
    return p ? this.favoriteService.favoritedIds().has(p.id) : false;
  });

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
