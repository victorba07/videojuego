import type { Metadata } from 'next'
import { Cinzel } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Cinzel: a roman-inspired display font perfect for dark fantasy titles
const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '600', '700', '900'],
})

export const metadata: Metadata = {
  title: 'Trivia Dungeon RPG',
  description: 'Un videojuego de trivia estilo RPG. Responde preguntas, derrota enemigos y domina el dungeon.',
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#080612',
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${cinzel.variable} bg-dungeon-bg`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
