import type { Metadata } from 'next';

import './globals.css'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Hilink - Adventure Travel Platform',
  description: 'Discover your next adventure with Hilink. A modern travel platform featuring offline maps, AR navigation, and global adventure community.',
  keywords: ['travel', 'adventure', 'tourism', 'camping', 'hiking', 'offline maps', 'AR navigation'],
  authors: [{ name: 'Akhilesh Dasari' }],
  creator: 'Akhilesh Dasari',
  publisher: 'Akhilesh Dasari',
  robots: 'index, follow',
  openGraph: {
    title: 'Hilink - Adventure Travel Platform',
    description: 'Discover your next adventure with Hilink. A modern travel platform featuring offline maps, AR navigation, and global adventure community.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hilink - Adventure Travel Platform',
    description: 'Discover your next adventure with Hilink. A modern travel platform featuring offline maps, AR navigation, and global adventure community.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="relative overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
