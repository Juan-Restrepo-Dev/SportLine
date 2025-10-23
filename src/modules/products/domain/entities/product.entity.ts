export interface Product {
  id: string;
  code: string; // unique
  name: string;
  description?: string | undefined;
  price: number;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

