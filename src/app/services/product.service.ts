import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Artisanal Sourdough Bread',
      price: 7.5,
      description:
        'Handcrafted, naturally leavened sourdough bread with a crispy crust and a soft, airy interior. Perfect for sandwiches or toast.',
      imageUrl: 'https://picsum.photos/seed/bread/600/600',
      category: 'Bakery',
      shop: { name: 'The Daily Rise Bakery', location: 'Main Street' },
    },
    {
      id: 2,
      name: 'Organic Honey Jar',
      price: 12.0,
      description:
        'Pure, unfiltered honey harvested from local wildflowers. Rich in flavor and perfect for tea, yogurt, or as a natural sweetener.',
      imageUrl: 'https://picsum.photos/seed/honey/600/600',
      category: 'Pantry',
      shop: { name: 'Bees Knees Honey', location: 'Green Valley' },
    },
    {
      id: 3,
      name: 'Handmade Ceramic Mug',
      price: 25.0,
      description:
        'A unique, wheel-thrown ceramic mug with a comfortable handle and a beautiful glaze finish. Each piece is one-of-a-kind.',
      imageUrl: 'https://picsum.photos/seed/mug/600/600',
      category: 'Home Goods',
      shop: { name: 'Clay & Co. Pottery', location: 'Arts District' },
    },
    {
      id: 4,
      name: 'Spicy Chili Oil',
      price: 9.0,
      description:
        'A fiery and aromatic chili oil infused with a blend of spices. Adds a kick to noodles, dumplings, eggs, and more.',
      imageUrl: 'https://picsum.photos/seed/chili/600/600',
      category: 'Pantry',
      shop: { name: 'The Pepper Mill', location: 'Market Square' },
    },
    {
      id: 5,
      name: 'Gourmet Coffee Beans',
      price: 18.5,
      description:
        'Fair-trade, single-origin coffee beans, medium-roasted to bring out notes of chocolate and citrus. Whole beans for maximum freshness.',
      imageUrl: 'https://picsum.photos/seed/coffee/600/600',
      category: 'Beverages',
      shop: { name: 'Grindhouse Coffee', location: 'West End' },
    },
    {
      id: 6,
      name: 'Natural Soy Wax Candle',
      price: 22.0,
      description:
        'A hand-poured soy wax candle with a calming lavender and chamomile scent. Made with essential oils and a cotton wick for a clean burn.',
      imageUrl: 'https://picsum.photos/seed/candle/600/600',
      category: 'Home Goods',
      shop: { name: 'The Wick & Flame', location: 'Oak Avenue' },
    },
  ];

  getProducts(category?: string | null) {
    if (category && category !== 'All') {
      return of(this.products.filter((p) => p.category === category));
    }
    return of(this.products);
  }

  getProductById(id: number) {
    return of(this.products.find((p) => p.id === id));
  }

  getCategories() {
    const categories = [...new Set(this.products.map((p) => p.category))];
    return of(['All', ...categories.sort()]);
  }
}
