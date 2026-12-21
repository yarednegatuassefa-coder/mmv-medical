-- Prevent authenticated users from changing their own authorization role.
-- RLS controls which profile row can be updated; column privileges control which
-- attributes may be changed. Role assignment remains an owner/admin operation.
BEGIN;

REVOKE UPDATE ON TABLE public.profiles FROM authenticated;
GRANT UPDATE (full_name, avatar_url) ON TABLE public.profiles TO authenticated;

COMMIT;
