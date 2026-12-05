import type { Metadata } from 'next'
import ContactContent from './ContactContent'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact — Neem contact op met Nieuw Niveau',
  description:
    'Stuur een bericht via het contactformulier, WhatsApp of e-mail. Nieuw Niveau, ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum. Telefoonnummer: +31 6 14 37 58 89.',
  openGraph: {
    title: 'Contact — Nieuw Niveau',
    description: 'De eerste stap is vaak de moeilijkste. Stuur een bericht — zonder drempel, zonder wachttijd.',
  },
}

export default function Contact() {
  return <ContactContent />
}
