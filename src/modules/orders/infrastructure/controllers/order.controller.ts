import type { Request, Response } from 'express';
import type { RegisterOrderUseCase } from '../../application/use-cases/register-order.use-case.js';
import type { ListOrdersUseCase } from '../../application/use-cases/list-orders.use-case.js';

export class OrderController {
  constructor(
    private readonly registerUC: RegisterOrderUseCase,
    private readonly listUC: ListOrdersUseCase,
  ) {}

  register = async (req: Request, res: Response) => {
    try {
      const result = await this.registerUC.execute(req.body);
      return res.status(201).json(result);
    } catch (e: any) {
      const code = e?.message?.includes('stock') ? 409 : 400;
      return res.status(code).json({ message: e?.message ?? 'Bad Request' });
    }
  };

  list = async (req: Request, res: Response) => {
    const filter = (req as any).validatedQuery ?? req.query;
    const items = await this.listUC.execute(filter);
    return res.status(200).json(items);
  };
}

