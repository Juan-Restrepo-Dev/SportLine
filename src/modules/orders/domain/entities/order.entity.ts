export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  clientId: string;
  total: number;
  status: 'CREATED' | 'PAID' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

