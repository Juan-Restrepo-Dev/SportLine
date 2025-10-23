import type { ProductRepository } from '../../domain/ports/product.repository.port.js';

export class DeleteProductUseCase {
  constructor(private readonly products: ProductRepository) {}
  async execute(id: string): Promise<void> {
    const found = await this.products.findById(id);
    if (!found) throw new Error('Product not found');
    await this.products.delete(id);
  }
}
