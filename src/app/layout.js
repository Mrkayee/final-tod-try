import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'The Kalki | Cyber-Spiritual Empire',
  description: 'A futuristic empire spanning film, AI research, manufacturing, travel, storytelling, and talent development.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Cinzel:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.className} bg-kalki-void text-kalki-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}
