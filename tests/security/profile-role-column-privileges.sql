-- Run against a disposable Supabase-compatible PostgreSQL database
-- after applying supabase/migrations/004_profile_role_column_privileges.sql.
DO $$
BEGIN
  IF has_column_privilege('authenticated', 'public.profiles', 'role', 'UPDATE') THEN
    RAISE EXCEPTION 'Security regression: authenticated can update profiles.role';
  END IF;
  IF NOT has_column_privilege('authenticated', 'public.profiles', 'full_name', 'UPDATE') THEN
    RAISE EXCEPTION 'Authenticated users must retain permission to update their own full_name';
  END IF;
  IF NOT has_column_privilege('authenticated', 'public.profiles', 'avatar_url', 'UPDATE') THEN
    RAISE EXCEPTION 'Authenticated users must retain permission to update their own avatar_url';
  END IF;
END $$;
