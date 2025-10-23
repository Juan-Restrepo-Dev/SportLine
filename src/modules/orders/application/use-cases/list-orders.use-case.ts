import type { ListOrdersQueryDto } from '../dtos/list-orders.query.dto.js';
import type { Order } from '../../domain/entities/order.entity.js';
import type { OrderRepository } from '../../domain/ports/order.repository.port.js';

export class ListOrdersUseCase {
  constructor(private readonly orders: OrderRepository) {}

  async execute(filter: ListOrdersQueryDto): Promise<Order[]> {
    return this.orders.list({
      clientId: filter.clientId,
      productId: filter.productId,
    });
  }
}
