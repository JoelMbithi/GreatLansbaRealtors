import Navbar from '@/shared/navbar';
import Footer from '@/shared/Footer';

import LanguageSelector from '@/shared/LanguageSelector';
import WhatsAppChat from '@/shared/WhatsAppChat';

import './globals.css';
import FloatingActions from '@/shared/FloatingSocial';

export const metadata = {
  title: 'Great Lansba Realtors | Real Estate in Kenya',
  description:
    'Great Lansba Realtors - Professional real estate services, property sales, land transactions and property management in Kenya.',
  icons: {
    icon: '/images/logo.webp',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />

        {/* Floating contact / social menu (right side, open by default) */}
        <FloatingActions />

        {/* Floating WhatsApp "Chat Us" pill (bottom-left) */}
        <WhatsAppChat />

        {/* Language selector (bottom-left, above WhatsApp) */}
        <div className="floating-lang">
          <LanguageSelector />
        </div>
      </body>
    </html>
  );
}