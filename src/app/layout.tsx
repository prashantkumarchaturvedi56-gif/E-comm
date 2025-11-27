import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/hooks/use-language';
import { CartProvider } from '@/hooks/use-cart';
import { FirebaseProvider } from '@/firebase/firebase-provider';
import { AuthProvider } from '@/firebase/auth-provider';

export const metadata: Metadata = {
  title: 'TechSphereX - Your Electronics Hub',
  description: 'Discover the latest in trending electronics at TechSphereX.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseProvider>
          <AuthProvider>
            <LanguageProvider>
              <CartProvider>
                {children}
                <Toaster />
              </CartProvider>
            </LanguageProvider>
          </AuthProvider>
        </FirebaseProvider>
      </body>
    </html>
  );
}
