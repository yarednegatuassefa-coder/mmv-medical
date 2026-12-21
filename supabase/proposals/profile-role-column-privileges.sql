-- PROPOSAL ONLY — do not apply manually.
-- Generate the final migration using the project's Supabase CLI workflow
-- after review and verification of the linked database/project.
-- Prevent authenticated users from changing their own authorization role.
BEGIN;

REVOKE UPDATE ON TABLE public.profiles FROM authenticated;
GRANT UPDATE (full_name, avatar_url) ON TABLE public.profiles TO authenticated;

COMMIT;
