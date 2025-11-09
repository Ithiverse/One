import { Space_Grotesk, Noto_Sans_Devanagari, Cinzel } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  display: 'swap',
  variable: '--font-devanagari',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cinzel',
})

export const metadata = {
  title: 'Ramayana Wax Museum | रामायण वैक्स म्यूज़ियम - Ayodhya',
  description: 'Experience India\'s first and only Ramayana-themed wax museum in Ayodhya. Journey through the epic with 35+ life-size wax figures in stunning Kerala architecture.',
  keywords: 'Ramayana Museum, Wax Museum Ayodhya, Ayodhya Tourism, Ram Mandir, Lord Rama, Wax Figures India',
  openGraph: {
    title: 'Ramayana Wax Museum - Experience the Epic',
    description: 'India\'s Only Ramayana Wax Museum in Ayodhya',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ramayana Wax Museum Ayodhya',
    description: 'Experience Ramayana Like Never Before',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#FF6B35',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${notoSansDevanagari.variable} ${cinzel.variable}`}>
      <body className="font-grotesk antialiased bg-white text-gray-900">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
