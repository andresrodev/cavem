import '../styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'CAVEM Dashboard',
  description: 'Demo dashboard with CAVEM',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  )
}