export interface CheckoutResponse {
  orderId: number;
  status: OrderStatus;
  amount: number;
  preferenceId: string;
  checkoutUrl: string;
}

export type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'CANCELLED';

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: number;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  preferenceId: string;
  checkoutUrl: string;
  items: OrderItem[];
}
