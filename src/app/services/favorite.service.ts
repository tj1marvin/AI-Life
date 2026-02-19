import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoriteService {
  private readonly localStorageKey = 'local-market-favorites';
  favoritedIds = signal<Set<number>>(this.loadFavorites());

  constructor() {
    effect(() => {
      this.saveFavorites(this.favoritedIds());
    });
  }

  private loadFavorites(): Set<number> {
    try {
      const storedFavorites = localStorage.getItem(this.localStorageKey);
      return storedFavorites ? new Set(JSON.parse(storedFavorites)) : new Set();
    } catch (e) {
      console.error('Error reading favorites from localStorage', e);
      return new Set();
    }
  }

  private saveFavorites(ids: Set<number>) {
    try {
      localStorage.setItem(
        this.localStorageKey,
        JSON.stringify(Array.from(ids))
      );
    } catch (e) {
      console.error('Error saving favorites to localStorage', e);
    }
  }

  toggleFavorite(productId: number): void {
    this.favoritedIds.update((currentIds) => {
      const newIds = new Set(currentIds);
      if (newIds.has(productId)) {
        newIds.delete(productId);
      } else {
        newIds.add(productId);
      }
      return newIds;
    });
  }
}
