# MMV staff access bootstrap

The approved-staff migration deliberately leaves every existing profile unapproved. Do not bulk-approve existing accounts.

## Before applying the migration

1. Disable public Supabase Auth sign-ups.
2. Review the Auth user list with the system owner.
3. Match each proposed staff account to its profile UUID and intended role.
4. Confirm at least one named person is authorized to act as the initial administrator.
5. Take a database backup and apply the migration in the intended environment.

## Bootstrap the first administrator

After the migration is applied, use the Supabase SQL Editor with an appropriately privileged database role. Replace the placeholder with the UUID of the individually verified Auth user. The profile must already exist and its role must already be `admin`.

```sql
BEGIN;

UPDATE public.profiles
SET approved = true
WHERE id = 'REPLACE-WITH-VERIFIED-AUTH-USER-UUID'
  AND role = 'admin'
  AND approved = false
RETURNING id, role, approved;

COMMIT;
```

Verify that exactly one row was returned. If zero or more than one row is returned, stop and investigate rather than broadening the update.

## Approve additional staff

Only after the first administrator can sign in, review each additional staff member and approve their exact profile UUID. Managers must have the `manager` role before approval.

```sql
UPDATE public.profiles
SET approved = true
WHERE id IN (
  'REPLACE-WITH-INDIVIDUALLY-VERIFIED-USER-UUID'
)
  AND role IN ('admin', 'manager')
  AND approved = false
RETURNING id, role, approved;
```

Review every returned row. Never approve by a broad role-only predicate, and never expose the service-role key in the browser or in this procedure.

## Operational checks

- Verify that an unapproved account cannot access `/app`, server actions, or protected API routes.
- Verify that an approved manager cannot perform admin-only actions.
- Verify that an approved admin can access the intended staff workflows.
- Verify RLS using real authenticated sessions, not only the Supabase service role (which bypasses RLS).
- Record the migration version and the reviewed approver identities in the organization's access-control change log.

This document is a manual bootstrap procedure, not an automated account approval mechanism.