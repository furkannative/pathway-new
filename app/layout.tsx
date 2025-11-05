import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import { Analytics } from '@vercel/analytics/react';
import PlausibleProvider from 'next-plausible';
import Sidebar from '@/components/Sidebar';
import NewFooter from '@/components/NewFooter';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ExploreCareers.io - Find Your Ideal Career Path',
  description:
    'Upload your resume and get personalized career recommendations based on your skills and experience.',
  openGraph: {
    title: 'ExploreCareers.io - Find Your Ideal Career Path',
    description:
      'Upload your resume and get personalized career recommendations based on your skills and experience.',
    url: 'https://pathway.io',
    siteName: 'Pathway',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ExploreCareers.io - Find Your Ideal Career Path',
    description:
      'Upload your resume and get personalized career recommendations based on your skills and experience.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
        <PlausibleProvider domain='pathway.io' />
      </head>
      <body className={inter.className}>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto bg-gray-50">
              {children}
            </main>
            <NewFooter />
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
