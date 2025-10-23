import { randomUUID } from 'node:crypto';
import type { Product } from '../../domain/entities/product.entity.js';
import type { CreateProductProps, ProductRepository, UpdateProductProps } from '../../domain/ports/product.repository.port.js';

export class InMemoryProductRepository implements ProductRepository {
  private items = new Map<string, Product>();

  async findById(id: string): Promise<Product | null> {
    return this.items.get(id) ?? null;
  }

  async findByCode(code: string): Promise<Product | null> {
    for (const p of this.items.values()) if (p.code === code) return p;
    return null;
  }

  async list(): Promise<Product[]> {
    return [...this.items.values()];
  }

  async create(data: CreateProductProps): Promise<Product> {
    const now = new Date();
    const id = randomUUID();
    const product: Product = {
      id,
      code: data.code,
      name: data.name,
      description: data.description,
      price: data.price,
      stock: data.stock,
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(id, product);
    return product;
  }

  async update(id: string, data: UpdateProductProps): Promise<Product> {
    const prev = await this.findById(id);
    if (!prev) throw new Error('Product not found');
    const updated: Product = {
      ...prev,
      name: data.name ?? prev.name,
      description: data.description ?? prev.description,
      price: data.price ?? prev.price,
      stock: data.stock ?? prev.stock,
      updatedAt: new Date(),
    };
    this.items.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    this.items.delete(id);
  }
}
