export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  specifications: { [key: string]: string };
}

export interface CartItem extends Product {
  quantity: number;
}
