/**
 * Base PaymentProvider Class
 * Separated to prevent circular module import dependencies.
 */
export class PaymentProvider {
  async createPaymentOrder(params) {
    throw new Error('createPaymentOrder method must be implemented');
  }

  async verifyWebhookSignature(payload, signature, headers) {
    throw new Error('verifyWebhookSignature method must be implemented');
  }

  async verifyPaymentStatus(transactionId) {
    throw new Error('verifyPaymentStatus method must be implemented');
  }
}
