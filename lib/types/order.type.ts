import { Payment, User } from '.';

export interface Order {
  orderId: string; // Order ID
  buyer: User; // Buyer information
  // items: OrderItem[];      // List of order items
  payment: Payment; // Payment information
  // logistics?: Logistics;   // Logistics information (optional)
  status: 'created' | 'paid' | 'shipped' | 'completed' | 'cancelled'; // Order status
  createdAt: string; // Order creation date/time
  updatedAt: string; // Last update date/time
  note?: string; // Order note (optional)
}
