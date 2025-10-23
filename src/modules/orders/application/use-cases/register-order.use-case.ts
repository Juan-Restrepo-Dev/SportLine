import type { CreateOrderDto } from '../../application/dtos/create-order.dto.js';
import type { Order } from '../../domain/entities/order.entity.js';
import type { CreateOrderProps, OrderRepository } from '../../domain/ports/order.repository.port.js';
import { HybridCryptoService } from '../../../shared/infrastructure/security/hybrid-crypto.service.js';

export class RegisterOrderUseCase {
  constructor(
    private readonly orders: OrderRepository,
    private readonly crypto?: HybridCryptoService,
  ) {}

  async execute(input: CreateOrderDto): Promise<Order> {
    let encryptedPayload: object | undefined;
    if (input.sensitive && this.crypto) {
      const bundle = this.crypto.encrypt(input.sensitive);
      encryptedPayload = {
        encrypted: bundle.encryptedPayload,
        encryptedKey: bundle.encryptedKey,
        iv: bundle.iv,
        authTag: bundle.authTag,
      };
    }
    const props: CreateOrderProps = {
      clientId: input.clientId,
      items: input.items.map(i => ({ productId: i.productId, quantity: i.quantity })),
      encryptedPayload,
    };
    return this.orders.create(props);
  }
}
