import type { Product } from '../../domain/entities/product.entity.js';
import type { ProductRepository } from '../../domain/ports/product.repository.port.js';

export class GetProductUseCase {
  constructor(private readonly products: ProductRepository) {}
  async byId(id: string): Promise<Product> {
    const found = await this.products.findById(id);
    if (!found) throw new Error('Product not found');
    return found;
  }
}

export class ListProductsUseCase {
  constructor(private readonly products: ProductRepository) {}
  async execute(): Promise<Product[]> {
    return this.products.list();
  }
}

