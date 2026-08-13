import { PaymentProvider } from './base-provider';

/**
 * Built-in Sandbox Mock Payment Provider
 * Enables full end-to-end testing of checkout and server-side entry generation.
 */
export class MockPaymentProvider extends PaymentProvider {
  async createPaymentOrder({ orderId, orderNumber, totalAmount, currency = 'INR', customer }) {
    const transactionId = `MOCK_TXN_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    return {
      provider: 'MOCK_PROVIDER',
      transactionId,
      paymentToken: `token_${transactionId}`,
      amount: totalAmount,
      currency,
      gatewayPayload: {
        orderId,
        orderNumber,
        customerName: customer.name,
        customerEmail: customer.email,
        simulatedWebhookUrl: `/api/payment/webhook`,
      },
    };
  }

  async verifyWebhookSignature(payload, signature, headers) {
    return true;
  }

  async verifyPaymentStatus(transactionId) {
    return {
      isSuccessful: true,
      status: 'PAID',
      amount: 100,
      transactionId,
      rawPayload: { mockVerification: true, timestamp: new Date().toISOString() },
    };
  }
}
