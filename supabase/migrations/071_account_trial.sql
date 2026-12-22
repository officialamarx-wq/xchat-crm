-- ============================================================
-- 071 — Free-trial access window per account.
--
-- `access_until` is the moment an account loses access to the
-- dashboard. NULL means unlimited (paid or internal accounts).
--
--   * New accounts get a 7-day free trial automatically.
--   * Accounts that already exist when this runs are left at NULL
--     (unlimited), so the operator's own account keeps working.
--   * To activate a paying client, the operator sets `access_until`
--     to the paid-through date (or NULL) in the Supabase table editor
--     or SQL editor, e.g.
--       UPDATE accounts SET access_until = now() + interval '30 days'
--       WHERE name = 'Client name';
--
-- Account admins can still rename their account, but they can never
-- change `access_until` themselves: only the service role / database
-- owner (SQL editor, table editor) can.
-- ============================================================

ALTER TABLE accounts ADD COLUMN IF NOT EXISTS access_until TIMESTAMPTZ;

-- Default only applies to rows inserted from now on; existing rows
-- keep NULL (unlimited).
ALTER TABLE accounts ALTER COLUMN access_until SET DEFAULT (NOW() + INTERVAL '7 days');

CREATE OR REPLACE FUNCTION accounts_guard_access_until()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.access_until IS DISTINCT FROM OLD.access_until
     AND COALESCE(auth.role(), '') IN ('authenticated', 'anon') THEN
    RAISE EXCEPTION 'access_until can only be changed by the operator';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_accounts_guard_access_until ON accounts;
CREATE TRIGGER trg_accounts_guard_access_until
  BEFORE UPDATE ON accounts
  FOR EACH ROW
  EXECUTE FUNCTION accounts_guard_access_until();
