import type { Router } from 'express';
import { ProductSequelizeRepository } from './repositories/product-sequelize.repository.js';
import { ProductModel } from './models/product.model.js';
import { CreateProductUseCase } from '../application/use-cases/create-product.use-case.js';
import { GetProductUseCase, ListProductsUseCase } from '../application/use-cases/get-product.use-case.js';
import { UpdateProductUseCase } from '../application/use-cases/update-product.use-case.js';
import { DeleteProductUseCase } from '../application/use-cases/delete-product.use-case.js';
import { ProductController } from './controllers/product.controller.js';
import { buildProductRouter } from './routes/product.routes.js';
import type { ProductRepository } from '../domain/ports/product.repository.port.js';

export const buildProductsModule = (repo?: ProductRepository): Router => {
  const products = repo ?? new ProductSequelizeRepository(ProductModel);
  const createUC = new CreateProductUseCase(products);
  const listUC = new ListProductsUseCase(products);
  const getUC = new GetProductUseCase(products);
  const updateUC = new UpdateProductUseCase(products);
  const deleteUC = new DeleteProductUseCase(products);
  const controller = new ProductController(createUC, listUC, getUC, updateUC, deleteUC);
  return buildProductRouter(controller);
};
