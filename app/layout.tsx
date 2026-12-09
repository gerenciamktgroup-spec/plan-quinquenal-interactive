import './globals.css'

export const metadata = {
  title: 'Plan Quinquenal Interactivo',
  description: 'Presentación interactiva tipo Sync para el Plan Nacional de Educación Quinquenal 2026-2031',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
