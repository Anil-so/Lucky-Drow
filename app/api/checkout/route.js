import { NextResponse } from 'next/server';
import { getPaymentProvider } from '@/lib/payment/provider';

export async function POST(request) {
  try {
    const body = await request.json();
    const { items, customer, paymentProvider = 'MOCK_PROVIDER' } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ success: false, message: 'Cart items empty' }, { status: 400 });
    }

    if (!customer?.name || !customer?.email || !customer?.mobile) {
      return NextResponse.json({ success: false, message: 'Customer details incomplete' }, { status: 400 });
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderNumber = `ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`;

    const provider = getPaymentProvider(paymentProvider);

    const paymentResult = await provider.createPaymentOrder({
      orderId: `ord_${Date.now()}`,
      orderNumber,
      totalAmount: subtotal,
      currency: 'INR',
      customer,
    });

    return NextResponse.json({
      success: true,
      order: {
        orderNumber,
        subtotal,
        totalAmount: subtotal,
        items,
        customer,
        payment: paymentResult,
      },
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
