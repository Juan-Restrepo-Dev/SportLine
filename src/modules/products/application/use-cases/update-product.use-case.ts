import type { Product } from '../../domain/entities/product.entity.js';
import type { ProductRepository } from '../../domain/ports/product.repository.port.js';

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  code?: string;
}

export class UpdateProductUseCase {
  constructor(private readonly products: ProductRepository) {}

  async execute(id: string, input: UpdateProductDto): Promise<Product> {
    if (input.code) {
      const withCode = await this.products.findByCode(input.code);
      if (withCode && withCode.id !== id) throw new Error('Product code already exists');
    }
    return this.products.update(id, {
      name: input.name,
      description: input.description,
      price: input.price,
      stock: input.stock,
    });
  }
}

