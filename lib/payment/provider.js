import { PaymentProvider } from './base-provider';
import { MockPaymentProvider } from './mock-provider';
import { RazorpayPaymentProvider } from './razorpay-provider';

export { PaymentProvider };

export function getPaymentProvider(providerName = 'MOCK_PROVIDER') {
  switch (providerName.toUpperCase()) {
    case 'RAZORPAY':
      return new RazorpayPaymentProvider();
    case 'MOCK_PROVIDER':
    default:
      return new MockPaymentProvider();
  }
}
