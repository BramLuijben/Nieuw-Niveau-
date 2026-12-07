import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

interface ContactForm {
  naam?: string
  email?: string
  telefoon?: string
  ik_ben?: string
  bericht?: string
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'E-mail service niet geconfigureerd' }, { status: 503 })
  }
  const resend = new Resend(apiKey)

  try {
    const { naam, email, telefoon, ik_ben, bericht }: ContactForm = await request.json()

    if (!naam?.trim() || !email?.trim() || !bericht?.trim() || !ik_ben) {
      return NextResponse.json({ error: 'Verplichte velden ontbreken' }, { status: 400 })
    }

    const ikBenLabels: Record<string, string> = {
      client:       'Cliënt of naasten',
      verwijzer:    'Verwijzer of sociaal team',
      zorgaanbieder: 'Zorgaanbieder',
      anders:       'Anders',
    }
    const ikBenLabel = ikBenLabels[ik_ben] ?? ik_ben

    // Mail naar Bram, als platte tekst: invoer van bezoekers wordt nooit als HTML gelezen
    const regels = [
      'Nieuw bericht via nieuwniveau.nl',
      '',
      `Naam: ${naam}`,
      `E-mail: ${email}`,
      ...(telefoon ? [`Telefoon: ${telefoon}`] : []),
      `Ik ben: ${ikBenLabel}`,
      '',
      'Bericht:',
      bericht,
    ]

    await resend.emails.send({
      from: 'website@nieuwniveau.nl',
      to: 'info@nieuwniveau.nl',
      replyTo: email,
      subject: `Nieuw contactverzoek van ${naam}`,
      text: regels.join('\n'),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    const msg = err instanceof Error ? err.message : JSON.stringify(err)
    const stack = err instanceof Error ? err.stack : undefined
    console.error('[contact] send failed:', msg)
    if (stack) console.error('[contact] stack:', stack)
    console.error('[contact] raw error:', err)
    return NextResponse.json({ error: 'Er is iets misgegaan bij het versturen. Probeer het later opnieuw of mail info@nieuwniveau.nl.' }, { status: 500 })
  }
}
