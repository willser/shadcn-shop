export interface Payment {
  paymentId: string; // Payment transaction ID
  method: 'alipay' | 'credit_card' | 'paypal' | 'other'; // Payment method
  amount: number; // Amount actually paid by the user
  totalAmount: number; // Total price of all items before discounts and shipping
  discountAmount: number; // Total discount applied to the order
  shippingFee: number; // Shipping fee for the order
  payableAmount: number; // Final amount due
  status: 'pending' | 'paid' | 'failed' | 'refunded'; // Payment status
  paidAt?: string; // Payment date/time
  externalTransactionId?: string; // Third-party payment transaction/order ID
}
