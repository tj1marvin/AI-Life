import { computed, effect, Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<CartItem[]>([]);

  // Computed signal for the total number of items in the cart
  cartCount = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  // Computed signal for the subtotal of all items
  subTotal = computed(() =>
    this.cartItems().reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    )
  );

  // Computed signal for tax (e.g., 8%)
  tax = computed(() => this.subTotal() * 0.08);

  // Computed signal for the final total
  total = computed(() => this.subTotal() + this.tax());

  addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existingItem = items.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, quantity: number) {
    this.cartItems.update((items) =>
      items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  removeFromCart(productId: number) {
    this.cartItems.update((items) =>
      items.filter((item) => item.product.id !== productId)
    );
  }
  
  clearCart() {
    this.cartItems.set([]);
  }
}
