import { NextResponse } from 'next/server';
import { INITIAL_SCHEMES } from '@/lib/demo-data';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ticketNumber = searchParams.get('num')?.trim().toUpperCase();

  if (!ticketNumber) {
    return NextResponse.json({ success: false, message: 'Ticket number parameter missing' }, { status: 400 });
  }

  // Check format standard e.g. LC-2026-XXXXXX or sample ticket LC-2026-008912
  const isValidFormat = /^LC-\d{4}-\d{6}$/.test(ticketNumber) || ticketNumber.startsWith('LC-');

  if (!isValidFormat) {
    return NextResponse.json({
      success: false,
      message: 'Invalid ticket number format. Expected format: LC-2026-XXXXXX',
    }, { status: 404 });
  }

  // Simulated DB lookup returning non-sensitive metadata
  const sampleScheme = INITIAL_SCHEMES[0];

  return NextResponse.json({
    success: true,
    data: {
      ticketNumber,
      status: 'VALID ENTRY',
      schemeTitle: sampleScheme.title,
      purchaseDate: new Date(Date.now() - 2 * 86400000).toISOString(),
      drawDate: sampleScheme.draw_date,
      verificationCode: 'LC-VER-SECURE-891',
      isAuthentic: true,
      legalRef: sampleScheme.legal_authorization_ref,
      // ABSOLUTELY NO CUSTOMER MOBILE, EMAIL, ADDRESS RETURNED HERE
    },
  });
}
