import type { Order } from '../entities/order.entity.js';

export interface OrderItemInput {
  productId: string;
  quantity: number;
}

export interface CreateOrderProps {
  clientId: string;
  items: OrderItemInput[];
  encryptedPayload?: object | undefined;
}

export interface ListOrdersFilter {
  clientId?: string | undefined;
  productId?: string | undefined;
}

export interface OrderRepository {
  create(data: CreateOrderProps): Promise<Order>;
  list(filter?: ListOrdersFilter): Promise<Order[]>;
  findById(id: string): Promise<Order | null>;
}

