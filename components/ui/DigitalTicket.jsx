'use client';

import { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CrownIcon } from './CrownLogo';
import { ShieldCheck, Download, ExternalLink, QrCode, CheckCircle2 } from 'lucide-react';

export function DigitalTicket({ entry }) {
  const [qrUrl, setQrUrl] = useState('');
  const [downloading, setDownloading] = useState(false);
  const ticketRef = useRef(null);

  useEffect(() => {
    if (entry) {
      const qrData = entry.qr_payload || `https://luckycrown.in/verify-ticket?num=${entry.ticket_number}`;
      QRCode.toDataURL(qrData, {
        width: 140,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      })
        .then((url) => setQrUrl(url))
        .catch((err) => console.error('Failed to generate QR code:', err));
    }
  }, [entry]);

  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    try {
      setDownloading(true);
      const canvas = await html2canvas(ticketRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#070709',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [100, 160],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, 100, 160);
      pdf.save(`LuckyCrown_Ticket_${entry.ticket_number}.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setDownloading(false);
    }
  };

  if (!entry) return null;

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto">
      {/* Visual Digital Ticket Printable Card */}
      <div
        ref={ticketRef}
        className="w-full rounded-3xl bg-gradient-to-b from-[#0d0d14] via-[#070709] to-[#0e0e16] border-2 border-crown-gold/60 p-6 text-white shadow-2xl relative overflow-hidden select-none"
      >
        {/* Decorative Gold Corner Wings & Watermark */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-crown-gold/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <CrownIcon className="w-64 h-64" />
        </div>

        {/* Ticket Header */}
        <div className="flex items-center justify-between border-b border-crown-border/80 pb-4 relative z-10">
          <div className="flex items-center gap-2.5">
            <CrownIcon className="w-8 h-8" />
            <div>
              <h3 className="font-display font-black text-sm tracking-wider text-crown-gold-light">
                LUCKY CROWN
              </h3>
              <p className="text-[9px] tracking-[0.2em] text-crown-gold/80 font-bold uppercase">
                LOTTERY
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 text-[10px] font-bold uppercase">
              <CheckCircle2 className="w-3 h-3" />
              {entry.status || 'VALID'}
            </span>
          </div>
        </div>

        {/* Scheme & Ticket Details */}
        <div className="py-4 space-y-3 relative z-10">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-crown-muted font-bold block">
              DRAW SCHEME
            </span>
            <h4 className="font-bold text-sm text-white line-clamp-1">
              {entry.scheme_title || entry.schemes?.title || 'Royal Crown Gold Draw'}
            </h4>
          </div>

          <div className="p-3 rounded-2xl bg-crown-dark/80 border border-crown-gold/30 flex items-center justify-between">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-crown-gold font-bold block">
                ENTRY NUMBER
              </span>
              <span className="font-mono text-base font-black tracking-wider text-yellow-200">
                {entry.ticket_number}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[9px] uppercase tracking-widest text-crown-muted font-bold block">
                VALUE
              </span>
              <span className="font-bold text-sm text-white">
                ₹{Number(entry.purchase_amount || entry.price || 199).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                CUSTOMER
              </span>
              <span className="font-semibold text-gray-200 truncate block">
                {entry.customer_name || 'Verified Ticket Holder'}
              </span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                DRAW DATE
              </span>
              <span className="font-semibold text-gray-200 block">
                {entry.draw_date ? new Date(entry.draw_date).toLocaleDateString('en-IN') : 'Scheduled'}
              </span>
            </div>
          </div>

          {/* QR Code & Verification Block */}
          <div className="pt-3 border-t border-crown-border/60 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                VERIFICATION CODE
              </span>
              <span className="font-mono text-xs font-bold text-crown-gold tracking-widest block">
                {entry.verification_code || 'LC-VER-8829'}
              </span>
              <span className="text-[8px] text-crown-muted flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Cryptographically Sealed
              </span>
            </div>

            {qrUrl && (
              <div className="p-1.5 rounded-xl bg-white border border-crown-gold/60 shadow-md">
                <img src={qrUrl} alt="Ticket QR Code" className="w-16 h-16 rounded" />
              </div>
            )}
          </div>
        </div>

        {/* Ticket Footer Banner */}
        <div className="pt-3 border-t border-crown-border/80 text-center relative z-10">
          <p className="text-[9px] font-semibold text-crown-gold-light/80 tracking-wider uppercase">
            Verify this entry at Lucky Crown Official Portal
          </p>
        </div>
      </div>

      {/* Ticket Action Buttons */}
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Generating PDF...' : 'Download PDF'}</span>
        </button>

        <a
          href={`/verify-ticket?num=${entry.ticket_number}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-crown-card border border-crown-gold/50 text-crown-gold text-xs font-bold hover:bg-crown-gold/10 transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Verify</span>
        </a>
      </div>
    </div>
  );
}
