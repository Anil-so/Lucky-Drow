import { NextResponse } from 'next/server';
import { generateTicketNumber, generateVerificationCode, generateQRPayload } from '@/lib/ticket-generator';
import { getPaymentProvider } from '@/lib/payment/provider';

export async function POST(request) {
  try {
    const body = await request.json();
    const { transactionId, orderNumber, items, customer, provider = 'MOCK_PROVIDER' } = body;

    // Verify payment server-side via PaymentProvider instance
    const paymentGateway = getPaymentProvider(provider);
    const verification = await paymentGateway.verifyPaymentStatus(transactionId);

    if (!verification.isSuccessful) {
      return NextResponse.json({ success: false, message: 'Payment verification failed' }, { status: 400 });
    }

    // Generate unique entries for each item in the verified order
    const generatedEntries = [];
    let startSeq = Math.floor(100000 + Math.random() * 800000);

    for (const item of items) {
      for (let i = 0; i < item.quantity; i++) {
        startSeq++;
        const ticketNumber = generateTicketNumber(startSeq);
        const verificationCode = generateVerificationCode(ticketNumber, customer.email);
        const qrPayload = generateQRPayload({
          ticketNumber,
          verificationCode,
          schemeId: item.schemeId,
          drawDate: item.drawDate,
        });

        const entryRecord = {
          id: `ent-${Date.now()}-${startSeq}`,
          ticket_number: ticketNumber,
          customer_name: customer.name,
          customer_email: customer.email,
          scheme_id: item.schemeId,
          scheme_title: item.title,
          tier_name: item.tierName,
          purchase_amount: item.price,
          purchase_timestamp: new Date().toISOString(),
          status: 'VALID',
          verification_code: verificationCode,
          qr_payload: qrPayload,
          draw_date: item.drawDate,
        };

        generatedEntries.push(entryRecord);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified and entries generated successfully',
      orderNumber,
      transactionId,
      entriesCount: generatedEntries.length,
      entries: generatedEntries,
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
