import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pixar Story Video Generator',
  description: 'Create viral YouTube Shorts with Pixar-style animations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
