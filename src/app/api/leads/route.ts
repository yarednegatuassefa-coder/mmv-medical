import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { z } from 'zod'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const whatsappLeadSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().min(7).max(20).regex(/^\+?[0-9\s\-()]+$/),
  source: z.enum(['whatsapp_button', 'website']).default('whatsapp_button'),
  language: z.enum(['en', 'fr', 'ar']).default('en'),
  response_consent: z.literal(true),
  marketing_consent: z.boolean().default(false),
  // Deliberately do not accept/store free-text messages or health information here.
})

export async function POST(req: Request) {
  try {
    const declaredLength = Number(req.headers.get('content-length') ?? '0')
    if (declaredLength > 8 * 1024) {
      return NextResponse.json({ error: 'Request too large' }, { status: 413 })
    }

    const rawBody = await req.text()
    if (new TextEncoder().encode(rawBody).byteLength > 8 * 1024) {
      return NextResponse.json({ error: 'Request too large' }, { status: 413 })
    }

    let body: unknown
    try {
      body = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
    }
    const parsed = whatsappLeadSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 })
    }

    const supabase = await createServiceClient()
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        full_name: parsed.data.name,
        whatsapp: parsed.data.phone,
        source: parsed.data.source,
        country: 'Other',
        stage: 'new',
        treatment: null,
        treatment_interest: 'whatsapp_intro',
        notes: null,
        updated_at: new Date().toISOString(),
      })
      .select('id')
      .single()

    if (error || !lead) {
      console.error('[whatsapp lead] Supabase insert failed:', error?.code ?? 'unknown')
      return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 })
    }

    const { error: activityError } = await supabase.from('lead_activities').insert({
      lead_id: lead.id,
      type: 'lead_created',
      title: 'Lead captured from WhatsApp entry point',
      metadata: {
        source: parsed.data.source,
        language: parsed.data.language,
        response_consent: true,
        marketing_consent: parsed.data.marketing_consent,
        privacy_notice_version: '2026-11-28',
        follow_up_status: 'awaiting_human_review',
      },
    })
    if (activityError) {
      console.error('[whatsapp lead] Audit insert failed:', activityError.code ?? 'unknown')
      const { error: rollbackError } = await supabase
        .from('leads')
        .delete()
        .eq('id', lead.id)
      if (rollbackError) {
        console.error('[whatsapp lead] Lead rollback failed:', rollbackError.code ?? 'unknown')
      }
      return NextResponse.json({ error: 'Could not securely record consent. Please try again later.' }, { status: 500 })
    }

    // No third-party CRM sync. WhatsApp itself is opened by the user; no automated
    // outbound messages are sent from this endpoint.
    return NextResponse.json({ ok: true, leadId: lead.id }, { status: 201 })
  } catch {
    console.error('[whatsapp lead] Request failed')
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
