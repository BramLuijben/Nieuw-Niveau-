import type { Metadata } from 'next'
import HomeContent from './HomeContent'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: { absolute: 'Nieuw Niveau — Ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum' },
  description:
    'Vastlopen is een beginpunt. Nieuw Niveau biedt ambulante WMO-begeleiding voor volwassenen in de regio\'s Amersfoort, Utrecht Zuidoost en Hilversum & Gooi. Thuis, op maat.',
  openGraph: {
    title: 'Nieuw Niveau — Ambulante begeleiding in Amersfoort, Utrecht Zuidoost en Hilversum',
    description:
      'Ambulante begeleiding voor volwassenen die klaar zijn voor de volgende stap. Regio Amersfoort, Utrecht Zuidoost en Hilversum & Gooi.',
  },
}

export default function Home() {
  return <HomeContent />
}
