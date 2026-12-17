
-- Revoke public EXECUTE on SECURITY DEFINER email queue functions; only service_role should call them
REVOKE EXECUTE ON FUNCTION public.email_queue_dispatch() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.email_queue_wake() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.email_queue_dispatch() TO service_role;
GRANT EXECUTE ON FUNCTION public.email_queue_wake() TO service_role;
GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;

-- Validate audit_submissions inserts (format & length limits) via trigger to prevent spam/abuse
CREATE OR REPLACE FUNCTION public.validate_audit_submission()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.email IS NULL OR length(NEW.email) < 5 OR length(NEW.email) > 320
     OR NEW.email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Invalid email format' USING ERRCODE = '22023';
  END IF;
  IF NEW.entreprise IS NULL OR length(trim(NEW.entreprise)) = 0 OR length(NEW.entreprise) > 200 THEN
    RAISE EXCEPTION 'Invalid entreprise' USING ERRCODE = '22023';
  END IF;
  IF NEW.prenom IS NOT NULL AND length(NEW.prenom) > 100 THEN
    RAISE EXCEPTION 'prenom too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.nom IS NOT NULL AND length(NEW.nom) > 100 THEN
    RAISE EXCEPTION 'nom too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.secteur IS NOT NULL AND length(NEW.secteur) > 200 THEN
    RAISE EXCEPTION 'secteur too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.tache1 IS NOT NULL AND length(NEW.tache1) > 2000 THEN
    RAISE EXCEPTION 'tache1 too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.tache2 IS NOT NULL AND length(NEW.tache2) > 2000 THEN
    RAISE EXCEPTION 'tache2 too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.tache3 IS NOT NULL AND length(NEW.tache3) > 2000 THEN
    RAISE EXCEPTION 'tache3 too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.base_connaissances IS NOT NULL AND length(NEW.base_connaissances) > 5000 THEN
    RAISE EXCEPTION 'base_connaissances too long' USING ERRCODE = '22023';
  END IF;
  IF NEW.critere_reussite IS NOT NULL AND length(NEW.critere_reussite) > 2000 THEN
    RAISE EXCEPTION 'critere_reussite too long' USING ERRCODE = '22023';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS validate_audit_submission_trg ON public.audit_submissions;
CREATE TRIGGER validate_audit_submission_trg
BEFORE INSERT OR UPDATE ON public.audit_submissions
FOR EACH ROW EXECUTE FUNCTION public.validate_audit_submission();

-- Confirm fail-closed for UPDATE/DELETE on audit_submissions with explicit deny policies
CREATE POLICY "Deny updates on audit_submissions"
ON public.audit_submissions FOR UPDATE
TO anon, authenticated
USING (false) WITH CHECK (false);

CREATE POLICY "Deny deletes on audit_submissions"
ON public.audit_submissions FOR DELETE
TO anon, authenticated
USING (false);
