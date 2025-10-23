import type { CreateProductDto } from '../../application/dtos/create-product.dto.js';
import type { Product } from '../../domain/entities/product.entity.js';
import type { ProductRepository } from '../../domain/ports/product.repository.port.js';

export class CreateProductUseCase {
  constructor(private readonly products: ProductRepository) {}

  async execute(input: CreateProductDto): Promise<Product> {
    const exists = await this.products.findByCode(input.code);
    if (exists) throw new Error('Product code already exists');
    return this.products.create({
      code: input.code,
      name: input.name,
      description: input.description,
      price: input.price,
      stock: input.stock,
    });
  }
}

