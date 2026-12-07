import type { Metadata } from 'next'
import HomeContent from './HomeContent'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: { absolute: 'Nieuw Niveau: ambulante begeleiding in Zuidoost Utrecht' },
  description:
    'Vastlopen is een beginpunt. Nieuw Niveau biedt ambulante WMO-begeleiding voor volwassenen in Zuidoost Utrecht. Thuis, op maat.',
  openGraph: {
    title: 'Nieuw Niveau: ambulante begeleiding in Zuidoost Utrecht',
    description:
      'Ambulante begeleiding voor volwassenen die klaar zijn voor de volgende stap. Regio Zuidoost Utrecht.',
  },
}

export default function Home() {
  return <HomeContent />
}
