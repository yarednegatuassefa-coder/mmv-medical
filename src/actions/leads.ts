'use server'

import { createServiceClient } from '@/lib/supabase/server'
import { leadFormSchema, leadUpdateSchema, manualLeadSchema, noteSchema } from '@/lib/validations/schemas'
import type { LeadFormData } from '@/lib/validations/schemas'
import type { Lead, Profile } from '@/types/database'

const PRIVACY_NOTICE_VERSION = '2026-11-28'

// ── PUBLIC LEAD CAPTURE ──────────────────────────────────────
export async function capturePublicLead(
  data: LeadFormData & { website?: string; _ts?: number }
) {
  if (data.website && data.website.length > 0) {
    return { success: false, error: 'Invalid submission' }
  }
  if (data._ts && Date.now() - data._ts < 3000) {
    return { success: false, error: 'Please try again' }
  }

  const parsed = leadFormSchema.safeParse(data)
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0]?.message ?? 'Validation error' }
  }

  const supabase = await createServiceClient() as any

  const since = new Date(Date.now() - 86400000).toISOString()
  const [emailMatch, phoneMatch] = await Promise.all([
    supabase.from('leads').select('id').eq('email', parsed.data.email)
      .gte('created_at', since).is('deleted_at', null).limit(1).maybeSingle(),
    supabase.from('leads').select('id').eq('whatsapp', parsed.data.whatsapp)
      .gte('created_at', since).is('deleted_at', null).limit(1).maybeSingle(),
  ])

  if (emailMatch.error || phoneMatch.error) {
    console.error('[capturePublicLead:duplicate-check]', emailMatch.error?.code ?? phoneMatch.error?.code ?? 'unknown')
    return { success: false, error: 'We could not verify your request. Please try again.' }
  }
  if (emailMatch.data || phoneMatch.data) return { success: true, duplicate: true }

  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp,
      country: parsed.data.country,
      // This field is retained for compatibility with the existing CRM schema,
      // but now contains only a non-clinical coordination topic.
      treatment: null,
      treatment_interest: parsed.data.treatment_interest,
      budget_range: null,
      preferred_travel_month: null,
      notes: null,
      source: 'website',
      stage: 'new',
      assigned_to: null,
    })
    .select('id')
    .single()

  if (error || !lead) {
    console.error('[capturePublicLead] Lead insert failed:', error?.code ?? 'unknown')
    return { success: false, error: 'Failed to save — please contact us by email' }
  }

  const followUpDueAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  const { error: activityError } = await supabase.from('lead_activities').insert({
    lead_id: (lead as Pick<Lead, 'id'>).id,
    type: 'consent_recorded',
    title: 'Website enquiry and consent recorded',
    metadata: {
      source: 'website',
      coordination_topic: parsed.data.treatment_interest,
      response_consent: true,
      marketing_consent: parsed.data.marketing_consent,
      privacy_notice_version: PRIVACY_NOTICE_VERSION,
      consent_recorded_at: new Date().toISOString(),
      assignment_status: 'unassigned_manual_queue',
      follow_up_status: 'awaiting_human_review',
      follow_up_due_at: followUpDueAt,
    },
  })

  if (activityError) {
    // Consent evidence is required for a successful capture. Compensate for the
    // preceding lead insert so a retry cannot silently succeed as a duplicate.
    console.error('[capturePublicLead] Lead activity audit insert failed:', activityError.code ?? 'unknown')
    const { error: rollbackError } = await supabase
      .from('leads')
      .delete()
      .eq('id', (lead as Pick<Lead, 'id'>).id)
    if (rollbackError) {
      console.error('[capturePublicLead] Lead rollback failed:', rollbackError.code ?? 'unknown')
    }
    return { success: false, error: 'Your enquiry could not be fully recorded. Please try again later or contact MMV directly.' }
  }

  // External CRM sync is intentionally disabled. It requires a documented processor
  // arrangement, lawful-basis review and an explicit owner-approved data-flow decision.
  return { success: true, leadId: (lead as Pick<Lead, 'id'>).id }
}


// ── INTERNAL MANUAL LEAD CREATION ────────────────────────────
export async function createManualLead(input: unknown) {
  const parsed = manualLeadSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0]?.message ?? 'Invalid lead data' }
  }

  const supabase = await createServiceClient() as any
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Unauthorized' }

  const { data: profileData } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()
  const profile = profileData as Pick<Profile, 'role'> | null
  if (!profile || !['admin', 'manager'].includes(profile.role)) {
    return { success: false, error: 'You do not have permission to create leads' }
  }

  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      whatsapp: parsed.data.whatsapp,
      country: parsed.data.country,
      treatment_interest: parsed.data.treatment_interest,
      budget_range: parsed.data.budget_range ?? null,
      preferred_travel_month: parsed.data.preferred_travel_month ?? null,
      notes: parsed.data.notes ?? null,
      stage: 'new',
      source: 'manual',
      created_by: user.id,
    })
    .select('id')
    .single()

  if (error || !lead) {
    console.error('[createManualLead] Insert failed:', error?.code ?? 'unknown')
    return { success: false, error: 'Failed to create lead' }
  }

  const { error: activityError } = await supabase.from('lead_activities').insert({
    lead_id: lead.id,
    type: 'lead_created',
    title: 'Lead created manually',
    metadata: { source: 'manual' },
    created_by: user.id,
  })
  if (activityError) {
    console.error('[createManualLead] Activity insert failed:', activityError.code ?? 'unknown')
    const { error: rollbackError } = await supabase.from('leads').delete().eq('id', lead.id)
    if (rollbackError) {
      console.error('[createManualLead] Rollback failed:', rollbackError.code ?? 'unknown')
    }
    return { success: false, error: 'Could not complete the lead audit record. Please try again.' }
  }

  return { success: true, leadId: lead.id }
}

// ── UPDATE STAGE ─────────────────────────────────────────────
export async function updateLeadStage(leadId: string, newStage: string, oldStage: string) {
  const supabase = await createServiceClient() as any
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Unauthorized' }

  const { error } = await supabase.from('leads').update({ stage: newStage }).eq('id', leadId)
  if (error) return { success: false, error: error.message }

  await supabase.from('lead_activities').insert({
    lead_id: leadId, type: 'stage_changed',
    title: `Stage: ${oldStage} → ${newStage}`,
    metadata: { from: oldStage, to: newStage },
    created_by: user.id,
  })

  return { success: true }
}

// ── UPDATE LEAD DETAILS ───────────────────────────────────────
export async function updateLead(input: unknown) {
  const parsed = leadUpdateSchema.safeParse(input)
  if (!parsed.success) return { success: false, error: 'Invalid data' }

  const supabase = await createServiceClient() as any
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Unauthorized' }

  const { id, ...updates } = parsed.data
  const { error } = await supabase.from('leads').update(updates).eq('id', id)
  if (error) return { success: false, error: error.message }

  await supabase.from('lead_activities').insert({
    lead_id: id, type: 'lead_updated', title: 'Lead details updated', created_by: user.id,
  })

  return { success: true }
}

// ── SOFT DELETE ───────────────────────────────────────────────
export async function deleteLead(leadId: string) {
  const supabase = await createServiceClient() as any
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Unauthorized' }

  const { data: profileData } = await supabase
    .from('profiles').select('role').eq('id', user.id).single()
  const profile = profileData as Pick<Profile, 'role'> | null
  if (profile?.role !== 'admin') return { success: false, error: 'Admin only' }

  const { error } = await supabase
    .from('leads').update({ deleted_at: new Date().toISOString() }).eq('id', leadId)

  return error ? { success: false, error: error.message } : { success: true }
}

// ── ADD NOTE ──────────────────────────────────────────────────
export async function addNote(input: unknown) {
  const parsed = noteSchema.safeParse(input)
  if (!parsed.success) return { success: false, error: 'Invalid note' }

  const supabase = await createServiceClient() as any
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { success: false, error: 'Unauthorized' }

  const { error } = await supabase.from('lead_notes').insert({
    lead_id: parsed.data.lead_id, content: parsed.data.content, created_by: user.id,
  })
  if (error) return { success: false, error: error.message }

  await supabase.from('lead_activities').insert({
    lead_id: parsed.data.lead_id, type: 'note_added', title: 'Note added', created_by: user.id,
  })

  return { success: true }
}
