import type { Metadata } from 'next'
import Link from 'next/link'
import { PublicNav } from '@/components/layout/public-nav'
import { PublicFooter } from '@/components/layout/public-footer'

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description: 'Information about personal data submitted through MMV Medical public enquiry channels.',
  robots: { index: false, follow: true },
}

const sections = [
  {
    title: 'Information you provide',
    body: `The current public enquiry form asks for your name, email address, WhatsApp number, country and one non-clinical coordination topic (such as understanding the coordination process or practical travel planning). It does not ask for a treatment area, budget, travel month, free-text message or medical information. Submit only information needed for an initial response. If you contact us by email or WhatsApp, we receive the information you choose to send through those services.`,
  },
  {
    title: 'Please do not send sensitive documents',
    body: `Do not submit medical records, diagnoses, X-rays, passport details, payment card information or other sensitive documents through the public website form or an initial WhatsApp message. If further information is genuinely needed, a coordinator should explain the purpose and an appropriate channel first.`,
  },
  {
    title: 'Why we use enquiry information',
    body: `We use information submitted to respond to your enquiry, communicate with you about the coordination process and, where relevant, organise the next step you requested. The website's lead-capture flow stores minimal enquiry records in the configured Supabase database. External CRM synchronisation is currently disabled. A separate optional marketing preference is recorded for review; it is not used to trigger automated campaigns. The treating healthcare provider is responsible for clinical assessment and treatment decisions.`,
  },
  {
    title: 'Service providers and channels',
    body: `The website is deployed through Vercel and uses Supabase for enquiry records. HubSpot contact synchronisation and third-party advertising/visitor-tracking scripts have been disabled while MMV reviews its data flows and consent configuration. Cookiebot consent management remains installed; its live configuration and any future analytics integrations must be tested before activation. If you choose WhatsApp or email, those providers process information under their own terms and privacy notices. MMV must confirm its legal entity, controller details, processor agreements, processing locations, retention periods, lawful bases and international-transfer safeguards before treating this notice as final.`,
  },
  {
    title: 'Your choices and rights',
    body: `You may contact hello@mmvmedical.org to ask about information associated with your enquiry or request correction or deletion where applicable. The legal rights, lawful bases and response periods that apply must be confirmed against MMV's operating jurisdiction and the countries in which patients are located.`,
  },
  {
    title: 'Cookies and measurement',
    body: `Cookiebot consent management is installed. Optional analytics and advertising tracking are currently disabled pending verification of consent signals and data minimisation. You can use the website's consent controls to review optional cookie choices where those controls are presented.`,
  },
  {
    title: 'Updates and contact',
    body: `This notice should be reviewed whenever the website, service providers, data flows or applicable legal entity changes. For privacy questions, contact hello@mmvmedical.org.`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PublicNav />
      <main className="site-main">
        <section className="site-hero site-hero--compact">
          <div className="site-shell">
            <p className="eyebrow">Your information</p>
            <h1 className="display-heading max-w-4xl">Privacy <em>notice.</em></h1>
            <p className="hero-copy max-w-2xl">A plain-language explanation of the information you may share when contacting MMV Medical.</p>
          </div>
        </section>
        <section className="site-section">
          <div className="site-shell max-w-4xl">
            <div className="mb-10 border-l-2 border-[#c8a66a] bg-white p-5 text-sm leading-7 text-[#536170]">
              Important: this is an operational notice, not a substitute for jurisdiction-specific legal advice. MMV must confirm its legal entity, data-controller identity, actual retention schedule, processor contracts and international-transfer safeguards before relying on it as a final legal policy.
            </div>
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section key={section.title} className="border-b border-[#14283b]/10 pb-8">
                  <p className="mb-3 font-mono text-[10px] tracking-[.18em] text-[#967744]">0{index + 1}</p>
                  <h2 className="mb-3 font-display text-3xl font-semibold text-[#14283b]">{section.title}</h2>
                  <p className="max-w-3xl text-sm leading-8 text-[#536170]">{section.body}</p>
                </section>
              ))}
            </div>
            <p className="mt-8 text-xs text-[#77818a]">Contact: <a href="mailto:hello@mmvmedical.org" className="underline">hello@mmvmedical.org</a></p>
            <Link href="/" className="mt-8 inline-flex text-sm text-[#967744] hover:text-[#14283b]">← Back to MMV Medical</Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  )
}
