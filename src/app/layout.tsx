import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Relatório de Mentorias',
  description: 'Acompanhamento de metas de sessões de mentoria por mentor',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
