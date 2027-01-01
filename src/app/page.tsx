import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock3, MessageCircle, Plane, ShieldCheck, Sparkles } from 'lucide-react'
import { PublicNav } from '@/components/layout/public-nav'
import { PublicFooter } from '@/components/layout/public-footer'
import { LeadFormSection } from '@/components/public/lead-form-section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Dental Care Coordination in Istanbul',
  description: 'Explore dental treatment options in Istanbul with personal coordination for international patients. Start with a no-obligation conversation with MMV Medical.',
  path: '/',
})

const TREATMENTS = [
  {
    title: 'Dental implants',
    description: 'Explore options for replacing one or more missing teeth, with clinical assessment by the treating dental team.',
    image: '/images/dental-implants-editorial.jpg',
    alt: 'Illustrative dental implant, crown and jawbone model',
  },
  {
    title: 'Veneers & smile design',
    description: 'Understand aesthetic options, materials and the questions to discuss with a qualified dental professional.',
    image: '/images/veneers-editorial.jpg',
    alt: 'Illustrative veneer shells and natural tooth forms',
  },
  {
    title: 'Full-arch restoration',
    description: 'Learn about full-arch approaches such as All-on-4 and All-on-6, subject to individual clinical suitability.',
    image: '/images/full-arch-editorial.jpg',
    alt: 'Illustrative dental arch model for full-arch treatment',
  },
]

const SUPPORT = [
  { title: 'One point of contact', text: 'A coordinator helps organise questions and explain the practical steps involved in evaluating a provider.' },
  { title: 'Clinical review stays clinical', text: 'Treatment suitability and final recommendations are assessed by the treating healthcare professionals.' },
  { title: 'Travel planning', text: 'Get help understanding the practical steps around appointments and a visit to Istanbul.' },
]

const STEPS = [
  { n: '01', title: 'Tell us what you are looking for', text: 'Share your goals and the best way to contact you. You do not need to know the name of a procedure.' },
  { n: '02', title: 'Discuss your options', text: 'We help you organise questions and understand what to verify directly with a healthcare provider. MMV is still building its provider network and cannot arrange a clinic referral at this stage.' },
  { n: '03', title: 'Plan the next steps', text: 'If you decide to proceed, your coordinator can help organise communication and travel logistics.' },
]

export default function HomePage() {
  return (
    <>
      <PublicNav />
      <main className="public-home overflow-hidden bg-[#f7f5f0] pt-0">
        <section className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(200,164,90,0.16),transparent_42%),linear-gradient(135deg,#f7f5f0_0%,#f1eee7_100%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 md:min-h-[680px] md:grid-cols-[1.02fr_0.98fr] md:gap-10 md:px-12 md:py-20">
            <div className="relative z-10 max-w-2xl mmv-hero-copy">
              <p className="mmv-editorial-kicker"><span>MMV MEDICAL</span><i aria-hidden="true" /> INTERNATIONAL COORDINATION · ISTANBUL</p>
              <h1 className="font-display text-[clamp(3.2rem,7vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#12243a]">
                A more considered way to explore <span className="text-[#a47d37]">dental care</span> in Istanbul.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#536170] sm:text-lg">
                Clear information, a dedicated point of contact and practical coordination — from your first enquiry to understanding the process. Clinical decisions remain with qualified healthcare professionals.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#consultation" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-[#12243a] px-7 text-sm font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(18,36,58,0.16)] transition hover:-translate-y-0.5 hover:bg-[#1e3554]">
                  Start a conversation <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <Link href="/treatments" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-sm border border-[#12243a]/15 bg-white/60 px-7 text-sm font-semibold text-[#12243a] transition hover:border-[#a47d37]/60 hover:bg-white">
                  Explore treatment areas
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[590px] md:ml-auto mmv-hero-visual">
              <span className="mmv-image-caption">ISTANBUL · TÜRKİYE</span>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[2px] bg-[#d9d4c9] shadow-[0_30px_80px_rgba(18,36,58,0.18)]">
                <Image
                  src="/images/istanbul-bosphorus-hero.jpg"
                  alt="Photograph of Istanbul’s historic skyline and Bosphorus strait"
                  width={3000}
                  height={2000}
                  className="h-full w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="approach" aria-labelledby="approach-heading" className="border-y border-[#12243a]/8 bg-white">
          <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 md:px-12">
            <h2 id="approach-heading" className="sr-only">How MMV coordinates your journey</h2>
          </div>
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 md:gap-10 md:px-12 md:py-14">
            {SUPPORT.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-xl text-[#12243a]">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#687582]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="treatments" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:px-12 md:py-28">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.025em] text-[#12243a] sm:text-5xl">Start with what matters to <span className="text-[#a47d37]">you.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#687582]">Every case is different. These are areas we can help you explore — not a diagnosis or a promise that a particular treatment is suitable.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {TREATMENTS.map((t) => (
              <article key={t.title} className="group overflow-hidden border border-[#12243a]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(18,36,58,0.11)]">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#e8e5dd]">
                  <Image src={t.image} alt={t.alt} width={1140} height={912} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#12243a]">{t.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#687582]">{t.description}</p>
                  <Link href="/treatments" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9b783d] transition group-hover:gap-3">
                    Explore options <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#12243a] px-5 py-20 text-white sm:px-8 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
              <div>
                <h2 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">From first question to a <span className="text-[#d5b879]">well-planned visit.</span></h2>
                <p className="mt-6 max-w-md text-sm leading-7 text-white/55">You stay in control at every stage. There is no obligation to travel or proceed with treatment after making an enquiry.</p>
                <a href="#consultation" className="mt-8 inline-flex items-center gap-3 border-b border-[#d5b879]/60 pb-2 text-sm font-semibold text-[#e6d2a8] transition hover:text-white">Talk to a coordinator <ArrowRight size={16} /></a>
              </div>
              <div className="divide-y divide-white/12 border-y border-white/12">
                {STEPS.map(step => (
                  <div key={step.n} className="grid gap-3 py-7 sm:grid-cols-[70px_1fr] sm:gap-6">
                    <span className="font-mono text-xs tracking-widest text-[#d5b879]">{step.n}</span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-7 text-white/55">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:px-12 md:py-28">
          <div>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-[#12243a] sm:text-5xl">Coordination without the <span className="text-[#a47d37]">pressure.</span></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#687582]">We help international patients understand the practical side of exploring care in Türkiye. MMV is currently developing its provider network; we do not claim to represent or refer patients to a clinic until a partnership is formally confirmed. Our role is to make the process clearer — not to replace independent clinical advice.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, title: 'Clear responsibilities', text: 'The treating clinic is responsible for diagnosis, clinical recommendations, consent and care.' },
              { icon: MessageCircle, title: 'Straight answers', text: 'Ask about process, timing, documents and the practical details before you decide.' },
              { icon: Clock3, title: 'Your pace', text: 'Take the time you need. An enquiry does not commit you to treatment or travel.' },
              { icon: Sparkles, title: 'Personal coordination', text: 'A human contact helps keep the non-clinical parts of your enquiry organised.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="border border-[#12243a]/10 bg-white p-6">
                <Icon size={20} className="text-[#a47d37]" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-xl font-semibold text-[#12243a]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#687582]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="consultation" className="scroll-mt-20 bg-[#ebe7de] px-5 py-20 sm:px-8 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-end">
              <div>
                <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-[#12243a] sm:text-5xl">Tell us what you would like to <span className="text-[#a47d37]">understand.</span></h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[#687582]">Send an enquiry and a coordinator can help you understand the next steps. Please do not include sensitive medical records or identity documents in this initial form.</p>
            </div>
            <LeadFormSection />
            <p className="mt-8 max-w-3xl text-[11px] leading-6 text-[#77818a]">MMV Medical provides coordination and facilitation services, not medical diagnosis or treatment. Any treatment recommendation, suitability assessment, clinical estimate and final price must be confirmed by the treating healthcare provider after appropriate review. Images are illustrative and do not guarantee an outcome.</p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  )
}
