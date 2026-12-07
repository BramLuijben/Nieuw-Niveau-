import type { Metadata } from 'next'
import DienstenContent from './DienstenContent'

export const metadata: Metadata = {
  alternates: { canonical: '/diensten' },
  title: 'Diensten',
  description:
    'Nieuw Niveau heeft een contract met de regio Zuidoost Utrecht voor Wmo-begeleiding in De Bilt, Bunnik, Utrechtse Heuvelrug, Wijk bij Duurstede en Zeist.',
  openGraph: {
    title: 'Diensten | Nieuw Niveau',
    description: 'Wmo-begeleiding met een contract in de regio Zuidoost Utrecht.',
  },
}

export default function Diensten() {
  return <DienstenContent />
}
