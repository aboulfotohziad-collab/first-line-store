export type View = 'home' | 'shop' | 'detail' | 'cart';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  subCategory?: string;
  image: string;
  description?: string;
  colors?: string[];
  sizes?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}
