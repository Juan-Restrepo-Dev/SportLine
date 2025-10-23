import type { Product } from '../../domain/entities/product.entity.js';
import type { CreateProductProps, ProductRepository, UpdateProductProps } from '../../domain/ports/product.repository.port.js';
import { ProductModel } from '../models/product.model.js';

export class ProductSequelizeRepository implements ProductRepository {
  constructor(private readonly model: typeof ProductModel) {}

  async findById(id: string): Promise<Product | null> {
    const row = await this.model.findByPk(id);
    return row ? (row.toJSON() as Product) : null;
  }

  async findByCode(code: string): Promise<Product | null> {
    const row = await this.model.findOne({ where: { code } });
    return row ? (row.toJSON() as Product) : null;
  }

  async list(): Promise<Product[]> {
    const rows = await this.model.findAll();
    return rows.map(r => r.toJSON() as Product);
  }

  async create(data: CreateProductProps): Promise<Product> {
    const row = await this.model.create({
      code: data.code,
      name: data.name,
      description: data.description ?? null,
      price: data.price,
      stock: data.stock,
    });
    return row.toJSON() as Product;
  }

  async update(id: string, data: UpdateProductProps): Promise<Product> {
    const row = await this.model.findByPk(id);
    if (!row) throw new Error('Product not found');
    row.set({
      name: data.name ?? row.get('name'),
      description: data.description ?? (row.get('description') as any),
      price: data.price ?? row.get('price'),
      stock: data.stock ?? row.get('stock'),
    });
    await row.save();
    return row.toJSON() as Product;
  }

  async delete(id: string): Promise<void> {
    await this.model.destroy({ where: { id } });
  }
}

