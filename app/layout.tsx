import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Comunidade Triad Skins – Skins de CS com preço real de mercado',
  description: 'Entre na comunidade Triad Skins e compre skins de CS2 pelo preço real de mercado. Participe do nosso grupo no WhatsApp!',
  openGraph: {
    title: 'Comunidade Triad Skins',
    description: 'O segredo pra comprar skins muito mais baratas!',
    url: 'https://triadskins.com.br/comunidade',
    siteName: 'Triad Skins',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
