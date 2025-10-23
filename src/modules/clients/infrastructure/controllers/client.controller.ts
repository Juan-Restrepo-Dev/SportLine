import type { Request, Response } from 'express';
import type { CreateClientUseCase } from '../../application/use-cases/create-client.use-case.js';
import type { ListClientsUseCase, GetClientUseCase } from '../../application/use-cases/get-client.use-case.js';
import type { UpdateClientUseCase, DeleteClientUseCase } from '../../application/use-cases/update-client.use-case.js';

export class ClientController {
  constructor(
    private readonly createUC: CreateClientUseCase,
    private readonly listUC: ListClientsUseCase,
    private readonly getUC: GetClientUseCase,
    private readonly updateUC: UpdateClientUseCase,
    private readonly deleteUC: DeleteClientUseCase,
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

