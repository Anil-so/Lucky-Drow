import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { PromotionModal } from '@/components/ui/PromotionModal';

export const metadata = {
  title: {
    default: 'Lucky Crown Lottery | Your Chance. Your Crown.',
    template: '%s | Lucky Crown Lottery',
  },
  description:
    'Lucky Crown Lottery is a premier luxury prize platform offering verified, audited schemes with transparent database inventory, real-time ticket allocation, and public cryptographic verification.',
  keywords: [
    'Lucky Crown Lottery',
    'Prize schemes India',
    'Verified draws',
    'Sovereign gold prize',
    'Luxury SUV contest',
    'Cryptographic digital ticket',
  ],
  authors: [{ name: 'Lucky Crown Team' }],
  openGraph: {
    title: 'Lucky Crown Lottery | Your Chance. Your Crown.',
    description: 'Premier luxury prize platform built on real database integrity, audited draws, and public verification.',
    url: 'https://luckycrown.in',
    siteName: 'Lucky Crown Lottery',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Lucky Crown Lottery Banner',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-crown-dark text-gray-100 flex flex-col min-h-screen">
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <Navbar />
              <main className="flex-1 w-full">{children}</main>
              <PromotionModal />
              <Footer />
              <MobileNav />
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
