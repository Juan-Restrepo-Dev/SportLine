import type { Request, Response } from 'express';
import type { CreateProductUseCase } from '../../application/use-cases/create-product.use-case.js';
import type { ListProductsUseCase, GetProductUseCase } from '../../application/use-cases/get-product.use-case.js';
import type { UpdateProductUseCase } from '../../application/use-cases/update-product.use-case.js';
import type { DeleteProductUseCase } from '../../application/use-cases/delete-product.use-case.js';

export class ProductController {
  constructor(
    private readonly createUC: CreateProductUseCase,
    private readonly listUC: ListProductsUseCase,
    private readonly getUC: GetProductUseCase,
    private readonly updateUC: UpdateProductUseCase,
    private readonly deleteUC: DeleteProductUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const result = await this.createUC.execute(req.body);
      return res.status(201).json(result);
    } catch (e: any) {
      return res.status(400).json({ message: e?.message ?? 'Bad Request' });
    }
  };

  list = async (_req: Request, res: Response) => {
    const items = await this.listUC.execute();
    return res.status(200).json(items);
  };

  get = async (req: Request, res: Response) => {
    try {
      const { id } = req.params as { id: string };
      const item = await this.getUC.byId(id);
      return res.status(200).json(item);
    } catch (e: any) {
      return res.status(404).json({ message: e?.message ?? 'Not Found' });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const { id } = req.params as { id: string };
      const item = await this.updateUC.execute(id, req.body);
      return res.status(200).json(item);
    } catch (e: any) {
      const code = e?.message?.includes('not found') ? 404 : 400;
      return res.status(code).json({ message: e?.message ?? 'Bad Request' });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const { id } = req.params as { id: string };
      await this.deleteUC.execute(id);
      return res.status(204).send();
    } catch (e: any) {
      return res.status(404).json({ message: e?.message ?? 'Not Found' });
    }
  };
}

