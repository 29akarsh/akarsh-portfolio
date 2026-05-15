import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
})

export const metadata: Metadata = {
  title: 'Akarsh Kumar Mishra | AI Engineer',
  description: 'AI Engineer specializing in Generative AI, LLMs, RAG systems, and AI Agents. Building intelligent systems with code, data, and creativity.',
  keywords: ['AI Engineer', 'Machine Learning', 'Generative AI', 'LLMs', 'RAG', 'AI Agents', 'Python', 'LangChain'],
  authors: [{ name: 'Akarsh Kumar Mishra' }],
  openGraph: {
    title: 'Akarsh Kumar Mishra | AI Engineer',
    description: 'AI Engineer specializing in Generative AI, LLMs, RAG systems, and AI Agents.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
