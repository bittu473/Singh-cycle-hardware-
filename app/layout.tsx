import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { StoreProvider } from '@/hooks/use-store';

export const metadata: Metadata = {
  title: 'SINGH CYCLE & HARDWARE | Premium 3D Super App',
  description: 'Experience futuristic luxury: Premium Bicycles, Professional Hardware, and Express Supermarket Grocery. Delivered locally in 10 minutes.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Cinzel:wght@500;700;800;900&family=Syncopate:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased text-slate-100 bg-[#07090e] selection:bg-amber-500/30 selection:text-amber-200" suppressHydrationWarning>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
