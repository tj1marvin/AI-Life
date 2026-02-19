import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  selector: 'app-product-card',
  template: `
    @if (product(); as product) {
      <div class="card h-100 shadow-sm">
        <div class="position-relative">
          <a
            [routerLink]="['/products', product.id]"
            class="d-block overflow-hidden"
          >
            <img
              [src]="product.imageUrl"
              [alt]="product.name"
              class="card-img-top product-image"
              style="height: 225px; object-fit: cover;"
            />
          </a>
          <button
            (click)="toggleFavorite($event, product.id)"
            class="btn btn-light btn-sm position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
            aria-label="Toggle favorite"
            title="Toggle favorite"
            style="--bs-btn-padding-y: .25rem; --bs-btn-padding-x: .5rem;"
          >
            @if (isFavorited()) {
              <i class="bi bi-heart-fill text-danger"></i>
            } @else {
              <i class="bi bi-heart text-secondary"></i>
            }
          </button>
        </div>

        <div class="card-body d-flex flex-column">
          <h3 class="card-title h5">
            <a
              [routerLink]="['/products', product.id]"
              class="text-decoration-none text-dark"
              >{{ product.name }}</a
            >
          </h3>
          <p class="card-subtitle mb-2 text-muted small">
            {{ product.shop.name }}
          </p>
          <div class="mt-auto pt-2">
            <div class="d-flex align-items-center justify-content-between">
              <span class="fs-5 fw-bold text-success">{{
                product.price | currency
              }}</span>
              <button
                (click)="addToCart(product)"
                class="btn btn-success btn-sm"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .product-image {
        transition: transform 0.3s ease;
      }
      .card:hover .product-image {
        transform: scale(1.05);
      }
    `,
  ],
  imports: [CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input.required<Product>();
  private cartService = inject(CartService);
  favoriteService = inject(FavoriteService);

  isFavorited = computed(() => {
    const p = this.product();
    return p ? this.favoriteService.favoritedIds().has(p.id) : false;
  });

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  toggleFavorite(event: MouseEvent, productId: number) {
    event.preventDefault();
    event.stopPropagation();
    this.favoriteService.toggleFavorite(productId);
  }
}
