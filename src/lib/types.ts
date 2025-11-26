
export interface Review {
  id: number;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  specifications: { [key: string]: string };
  colors?: string[];
  warranty?: string;
  guarantee?: string;
  origin?: string;
  reviews?: Review[];
  bankOffer?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}
