import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  weight: ['400', '600', '700'], 
  subsets: ['latin'], 
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CliqPay | Social-Fi Reimagined',
  description: 'Instant payments with your clique—no awkward IOUs, pure social trust. Built on Movement.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} dark`}>
      <body className="font-sans antialiased" suppressHydrationWarning={true}>
        <Providers>
          <div className="min-h-screen bg-dark-bg text-white">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}