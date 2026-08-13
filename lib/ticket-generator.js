import crypto from 'crypto';

/**
 * Server-Side Ticket & Verification Payload Generator
 */

/**
 * Generates formatted unique ticket number (e.g., LC-2026-000101)
 * @param {number|string} sequenceNumber 
 * @returns {string} Ticket number
 */
export function generateTicketNumber(sequenceNumber) {
  const currentYear = new Date().getFullYear();
  const paddedSeq = String(sequenceNumber).padStart(6, '0');
  return `LC-${currentYear}-${paddedSeq}`;
}

/**
 * Generates cryptographically unique verification code for digital ticket
 * @param {string} ticketNumber 
 * @param {string} userId 
 * @returns {string} Verification code
 */
export function generateVerificationCode(ticketNumber, userId) {
  const secret = process.env.TICKET_VERIFICATION_SECRET || 'LUCKY_CROWN_SECURE_SALT_2026';
  const data = `${ticketNumber}:${userId}:${Date.now()}:${Math.random()}`;
  return crypto.createHmac('sha256', secret).update(data).digest('hex').substring(0, 16).toUpperCase();
}

/**
 * Generates structured payload for digital ticket QR code
 * @param {Object} entryData 
 * @returns {string} JSON payload string for QR scanner
 */
export function generateQRPayload({ ticketNumber, verificationCode, schemeId, drawDate }) {
  const payload = {
    app: 'LUCKY_CROWN_LOTTERY',
    ticket: ticketNumber,
    code: verificationCode,
    scheme: schemeId,
    drawDate: drawDate || null,
    verifyUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'https://luckycrown.in'}/verify-ticket?num=${encodeURIComponent(ticketNumber)}&code=${encodeURIComponent(verificationCode)}`,
  };
  return JSON.stringify(payload);
}
