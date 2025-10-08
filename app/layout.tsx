import '../styles/globals.css'
import React from 'react'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'

export const metadata = {
  title: 'CAVEM Dashboard',
  description: 'Demo dashboard with CAVEM',
  mes: 'Septiembre 2025',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Header mes={metadata.mes} />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}