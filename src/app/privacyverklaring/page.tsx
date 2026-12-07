import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacyverklaring',
  description: 'Privacyverklaring van Nieuw Niveau Begeleiding.',
  robots: { index: false },
}

const link = { color: 'var(--zalm-donker)' }
const lijst = { paddingLeft: '20px', display: 'flex', flexDirection: 'column' as const, gap: '6px' }

export default function Privacyverklaring() {
  return (
    <main className="page" style={{ background: 'var(--creme)' }}>
      <div className="page-inner" style={{ maxWidth: '720px' }}>

        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '48px' }}>Privacyverklaring</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

          <section>
            <Kop titel="Wie is verantwoordelijk" />
            <p>
              Nieuw Niveau Begeleiding (eenmanszaak, KvK 42035269), Amersfoort. Bram Luijben,{' '}
              <a href="mailto:info@nieuwniveau.nl" style={link}>info@nieuwniveau.nl</a>,{' '}
              <a href="tel:+31614375889" style={link}>+31 6 14 37 58 89</a>.
            </p>
          </section>

          <section>
            <Kop titel="Website en contact" />
            <ul style={lijst}>
              <li>Gegevens: wat je invult in het contactformulier of mij stuurt of vertelt (zoals naam, e-mailadres, telefoonnummer, wie je bent en je bericht) en technische gegevens zoals je IP-adres.</li>
              <li>Doel: je bericht beantwoorden en de website tonen en beveiligen.</li>
              <li>Grondslag: mijn gerechtvaardigd belang bij het beantwoorden van berichten en bij een werkende, veilige website.</li>
              <li>Bewaartermijn: niet langer dan nodig voor dit doel.</li>
              <li>Stuur je een WhatsApp-bericht, dan verwerkt ook WhatsApp (Meta) je gegevens.</li>
            </ul>
          </section>

          <section>
            <Kop titel="Begeleiding" />
            <ul style={lijst}>
              <li>Gegevens: naam, contactgegevens, geboortedatum, burgerservicenummer, gegevens over je gezondheid, welzijn en zelfredzaamheid, en gegevens van mantelzorgers over de hulp die zij geven.</li>
              <li>Herkomst: van jou, van de gemeente en van anderen die bij je begeleiding betrokken zijn.</li>
              <li>Doel: begeleiding, cliëntdossier, communicatie en administratie.</li>
              <li>Grondslag: de afspraken met jou over begeleiding en wettelijke verplichtingen. Artikel 5.1.2 van de Wmo 2015 staat toe dat ik hiervoor gegevens gebruik, ook over je gezondheid, als dat nodig is.</li>
              <li>Zonder deze gegevens kan ik je niet begeleiden.</li>
              <li>Bewaartermijn: 15 jaar na de laatste wijziging in je dossier, of langer als dat redelijkerwijs nodig is (artikel 5.3.4 Wmo 2015). Je kunt vragen om vernietiging. De wet bepaalt wanneer dat niet kan (artikel 5.3.5 Wmo 2015).</li>
            </ul>
          </section>

          <section>
            <Kop titel="Wie gegevens krijgt" />
            <ul style={lijst}>
              <li>Leveranciers die voor mij werken, zoals voor website, e-mail, cliëntdossier en administratie.</li>
              <li>De gemeente, als de wet of mijn contract met de gemeente dat verplicht.</li>
              <li>Klachtenportaal Zorg, bij een klacht.</li>
              <li>Anderen, als je toestemming geeft of als de wet dat toestaat of verplicht.</li>
            </ul>
          </section>

          <section>
            <Kop titel="Buiten Europa" />
            <p>
              Mijn website draait bij Netlify en het contactformulier verstuurt via Resend. Dit zijn Amerikaanse bedrijven. Gegevens kunnen in de Verenigde Staten worden verwerkt. Daarvoor gelden het EU-VS Data Privacy Framework (afspraak tussen Europa en de VS over bescherming van gegevens) of modelcontractbepalingen van de Europese Commissie. Een kopie van die bepalingen vraag je op via{' '}
              <a href="mailto:info@nieuwniveau.nl" style={link}>info@nieuwniveau.nl</a>.
            </p>
          </section>

          <section>
            <Kop titel="Je rechten" />
            <p>
              Je kunt vragen om inzage, correctie, verwijdering, beperking en overdracht van je gegevens, en bezwaar maken tegen het gebruik. Dat doe je via{' '}
              <a href="mailto:info@nieuwniveau.nl" style={link}>info@nieuwniveau.nl</a>. Gaf je toestemming, dan kun je die altijd intrekken. Wat daarvoor al gebeurde, blijft rechtmatig. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens:{' '}
              <a href="https://www.autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener noreferrer" style={link}>https://www.autoriteitpersoonsgegevens.nl</a>
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}

function Kop({ titel }: { titel: string }) {
  return <h2 style={{ marginBottom: '8px' }}>{titel}</h2>
}
