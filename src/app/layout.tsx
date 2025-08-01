import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import { TelegramProvider } from '@/hooks/useTelegram';
import { CartProvider } from '@/hooks/useCart';
import LoginGate from '@/components/auth/LoginGate';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Telegram Mini App',
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-dvh
                 pt-[theme(spacing.header)]
                 pb-[theme(spacing.nav)]">
        <TelegramProvider>
          <CartProvider>
            <Header />
            <LoginGate>
              <main className="flex-1 pt-2 px-3 sm:px-4">{children}</main>
            </LoginGate>
            <BottomNav />
          </CartProvider>
        </TelegramProvider>
        <Script id="theme-init" strategy="beforeInteractive">
          {`document.documentElement.classList.toggle('dark', localStorage.getItem('cc_theme')==='dark');`}
        </Script>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
