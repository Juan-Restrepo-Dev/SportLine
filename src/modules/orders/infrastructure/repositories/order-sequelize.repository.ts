import type { Order } from '../../domain/entities/order.entity.js';
import type { CreateOrderProps, ListOrdersFilter, OrderRepository } from '../../domain/ports/order.repository.port.js';
import { OrderModel } from '../models/order.model.js';
import { OrderItemModel } from '../models/order-item.model.js';
import { ProductModel } from '../../../products/infrastructure/models/product.model.js';
import { Op } from '@sequelize/core';
import { sequelize } from '../../../../config/database.js';

export class OrderSequelizeRepository implements OrderRepository {
  async create(data: CreateOrderProps): Promise<Order> {
    return sequelize.transaction(async (tx) => {
      const productIds = data.items.map(i => i.productId);
      const products = await ProductModel.findAll({ where: { id: { [Op.in]: productIds } }, transaction: tx });
      const byId = new Map(products.map(p => [p.id as string, p]));
      let total = 0;
      for (const item of data.items) {
        const p = byId.get(item.productId);
        if (!p) throw new Error('Product not found');
        const stock = p.stock as number;
        if (item.quantity > stock) throw new Error('Insufficient stock');
        const price = Number(p.price);
        total += price * item.quantity;
      }

      const order = await OrderModel.create(
        {
          clientId: data.clientId,
          total,
          status: 'CREATED',
          encryptedPayload: data.encryptedPayload ?? null,
        },
        { transaction: tx }
      );

      for (const item of data.items) {
        const p = byId.get(item.productId)!;
        const unitPrice = Number(p.price);
        const subtotal = unitPrice * item.quantity;
        await OrderItemModel.create(
          { orderId: order.get('id') as string, productId: item.productId, quantity: item.quantity, unitPrice, subtotal },
          { transaction: tx }
        );
        p.set({ stock: (p.stock as number) - item.quantity });
        await p.save({ transaction: tx });
      }

      return order.toJSON() as Order;
    });
  }

  async list(filter?: ListOrdersFilter): Promise<Order[]> {
    const where: any = {};
    if (filter?.clientId) where.clientId = filter.clientId;
    const include: any[] = [];
    if (filter?.productId) {
      include.push({ model: ProductModel, through: { attributes: [] }, where: { id: filter.productId } });
    }
    const rows = await OrderModel.findAll({ where, include });
    return rows.map(r => r.toJSON() as Order);
  }

  async findById(id: string): Promise<Order | null> {
    const row = await OrderModel.findByPk(id, { include: [{ model: ProductModel, through: { attributes: [] } }] });
    return row ? (row.toJSON() as Order) : null;
  }
}

