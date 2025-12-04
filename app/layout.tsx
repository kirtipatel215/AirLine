
import React from 'react';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import AuthModal from '@/components/auth/AuthModal';
import '@/index.css'; // Assuming styles are here or standard Next.js globals.css

export const metadata = {
  title: 'Vedanco Air | Private Jet Charter',
  description: 'Premium Air Charter Aggregator platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html: `
          tailwind.config = {
            theme: {
              extend: {
                fontFamily: { sans: ['Inter', 'sans-serif'], serif: ['Playfair Display', 'serif'] },
                colors: {
                  gold: { 50: '#fffbeb', 100: '#fef3c7', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
                  navy: { 50: '#f8fafc', 800: '#1e293b', 900: '#0f172a', 950: '#020617' }
                }
              }
            }
          }
        `}} />
      </head>
      <body className="bg-gray-50 text-navy-900 antialiased">
        <AuthProvider>
          <Navbar />
          {children}
          <AuthModal />
        </AuthProvider>
      </body>
    </html>
  );
}
