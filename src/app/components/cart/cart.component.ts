import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  template: `
    <div class="bg-white rounded shadow-lg p-4 p-md-5">
      <h1 class="h2 fw-bold text-dark mb-4">Your Shopping Cart</h1>
      @if (cartService.cartCount() > 0) {
        <div class="row g-4">
          <div class="col-lg-8">
            @for (item of cartService.cartItems(); track item.product.id) {
              <div
                class="d-flex align-items-center bg-light p-3 rounded shadow-sm mb-3"
              >
                <img
                  [src]="item.product.imageUrl"
                  [alt]="item.product.name"
                  class="rounded me-3"
                  style="width: 80px; height: 80px; object-fit: cover;"
                />
                <div class="flex-grow-1">
                  <h3 class="h6 mb-1 text-dark">
                    {{ item.product.name }}
                  </h3>
                  <p class="small text-muted">
                    {{ item.product.price | currency }}
                  </p>
                </div>
                <div class="d-flex align-items-center">
                  <button
                    (click)="updateQuantity(item.product.id, item.quantity - 1)"
                    class="btn btn-sm btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
                    style="width: 32px; height: 32px;"
                  >
                    -
                  </button>
                  <span class="px-3 fw-medium">{{ item.quantity }}</span>
                  <button
                    (click)="updateQuantity(item.product.id, item.quantity + 1)"
                    class="btn btn-sm btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
                    style="width: 32px; height: 32px;"
                  >
                    +
                  </button>
                </div>
                <div class="text-end ms-4" style="width: 100px;">
                  <p class="fw-semibold">
                    {{ item.product.price * item.quantity | currency }}
                  </p>
                </div>
                <button
                  (click)="removeFromCart(item.product.id)"
                  class="btn-close ms-4"
                  aria-label="Remove item"
                ></button>
              </div>
            }
          </div>
          <div class="col-lg-4">
            <div class="bg-light p-4 rounded shadow-sm">
              <h2 class="h4 fw-semibold mb-4">Order Summary</h2>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{{ cartService.subTotal() | currency }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Taxes (8%)</span>
                <span>{{ cartService.tax() | currency }}</span>
              </div>
              <div
                class="d-flex justify-content-between fw-bold fs-5 border-top pt-2 mt-2"
              >
                <span>Total</span>
                <span>{{ cartService.total() | currency }}</span>
              </div>
              <button
                (click)="checkout()"
                class="w-100 mt-4 btn btn-success btn-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      } @else {
        <div class="text-center py-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            fill="currentColor"
            class="bi bi-cart3 text-muted mx-auto"
            viewBox="0 0 16 16"
          >
            <path
              d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.402h-8.387l-.528 1.056A.5.5 0 0 0 5 10.5h7a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.45-.678L5.443 8.5H3.75l-.75 1.5a.5.5 0 0 1-.94-.316L3.49 3H.5a.5.5 0 0 1-.5-.5zM3.14 4l.75 1.5h8.14l.75-1.5H3.14zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"
            />
          </svg>
          <h2 class="mt-4 h4 fw-semibold text-secondary">
            Your cart is empty
          </h2>
          <p class="mt-2 text-muted">
            Looks like you haven't added anything to your cart yet.
          </p>
          <a
            routerLink="/products"
            class="mt-4 btn btn-success"
            >Continue Shopping</a
          >
        </div>
      }
    </div>
  `,
  imports: [CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  cartService = inject(CartService);

  updateQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  checkout() {
    alert('Thank you for your order! (This is a demo)');
    this.cartService.clearCart();
  }
}
