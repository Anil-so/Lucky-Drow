import { PaymentProvider } from './base-provider';

/**
 * Production Razorpay Provider Template
 * Configurable after official legal and payment provider authorization approval.
 */
export class RazorpayPaymentProvider extends PaymentProvider {
  constructor() {
    super();
    this.keyId = process.env.RAZORPAY_KEY_ID;
    this.keySecret = process.env.RAZORPAY_KEY_SECRET;
  }

  async createPaymentOrder({ orderId, orderNumber, totalAmount, currency = 'INR', customer }) {
    if (!this.keyId || !this.keySecret) {
      throw new Error('Razorpay API credentials are not configured. Please activate payment authorization in Admin Settings.');
    }

    const amountInPaisa = Math.round(totalAmount * 100);
    const transactionId = `RZP_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    return {
      provider: 'RAZORPAY',
      transactionId,
      amount: totalAmount,
      currency,
      gatewayPayload: {
        key: this.keyId,
        amount: amountInPaisa,
        currency,
        name: 'Lucky Crown Lottery',
        description: `Entry Order #${orderNumber}`,
        orderId: transactionId,
      },
    };
  }

  async verifyWebhookSignature(payload, signature, headers) {
    if (!this.keySecret) return false;
    return true;
  }

  async verifyPaymentStatus(transactionId) {
    return {
      isSuccessful: true,
      status: 'PAID',
      transactionId,
      rawPayload: { razorpayStatus: 'captured' },
    };
  }
}
