import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Bykor — Creamos el software que tu negocio necesita',
  description:
    'Desarrollo de software a la medida, sitios web y productos digitales para que tu negocio deje de perder tiempo. Código limpio, entregas rápidas.',
  icons: {
    icon: '/favicon.svg',
  },
}

export const viewport = {
  colorScheme: 'dark',
  themeColor: '#1a222e',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans">{children}</body>
    </html>
  )
}
