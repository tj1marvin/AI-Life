export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  shop: {
    name: string;
    location: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}
