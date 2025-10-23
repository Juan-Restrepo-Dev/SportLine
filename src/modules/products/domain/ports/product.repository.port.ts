import type { Product } from '../entities/product.entity.js';

export interface CreateProductProps {
  code: string;
  name: string;
  description?: string | undefined;
  price: number;
  stock: number;
}

export interface UpdateProductProps {
  name?: string | undefined;
  description?: string | undefined;
  price?: number | undefined;
  stock?: number | undefined;
}

export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  findByCode(code: string): Promise<Product | null>;
  list(): Promise<Product[]>;
  create(data: CreateProductProps): Promise<Product>;
  update(id: string, data: UpdateProductProps): Promise<Product>;
  delete(id: string): Promise<void>;
}

