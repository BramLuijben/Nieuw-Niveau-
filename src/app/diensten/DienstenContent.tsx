'use client'

import Link from 'next/link'
import { FadeIn, Stagger, StaggerItem } from '@/components/Animate'
import styles from './Diensten.module.css'

const gemeenten = ['De Bilt', 'Bunnik', 'Utrechtse Heuvelrug', 'Wijk bij Duurstede', 'Zeist']

export default function DienstenContent() {
  return (
    <main className={`page ${styles.page}`}>
      <div className={styles.mobileBlobs} aria-hidden="true" />
      <div className="page-inner">
        <FadeIn delay={0.05}>
          <div className="eyebrow"><span className="eyebrow-num">04</span> Diensten</div>
        </FadeIn>

        <FadeIn delay={0.12} from="left">
          <h1>Wmo-begeleiding in <em>Zuidoost Utrecht</em></h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className={styles.intro}>
            Nieuw Niveau heeft een contract met de regio Zuidoost Utrecht (ZOU).
            Daarmee bieden wij ambulante begeleiding vanuit de Wmo in vijf gemeenten.
          </p>
          <p className={styles.uitnodiging}>
            Neem met ons vrijblijvend contact op als je in de onderstaande gemeenten woont.
          </p>
        </FadeIn>

        <FadeIn delay={0.28}>
          <section className={styles.contract}>
            <div className={styles.contractTekst}>
              <h2 className={styles.contractTitel}>Regio Zuidoost Utrecht</h2>
              <p className={styles.contractDesc}>
                Wmo-begeleiding met een beschikking van je gemeente.
              </p>
            </div>

            <Stagger className={styles.gemeenten} stagger={0.08} delay={0.1}>
              {gemeenten.map((g, i) => (
                <StaggerItem key={g}>
                  <div className={styles.gemeente}>
                    <span className={styles.gemeenteNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.gemeenteNaam}>{g}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className={styles.cta}>
            <p className={styles.ctaTekst}>Woon je in een van deze gemeenten?</p>
            <Link href="/contact" className="btn-primary">
              Neem contact op <span className="arrow">→</span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </main>
  )
}
