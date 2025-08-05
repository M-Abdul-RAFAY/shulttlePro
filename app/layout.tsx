import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShuttlePro - Complete CRM & OMS Platform',
  description: 'All-in-one business automation platform for e-commerce businesses. CRM, Order Management, WhatsApp Integration, and more.',
  keywords: 'CRM, OMS, Order Management, WhatsApp Business, E-commerce Automation, Business Management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}