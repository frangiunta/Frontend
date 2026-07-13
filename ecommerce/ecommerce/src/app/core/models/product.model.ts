export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export interface CreateProductRequest {
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
}