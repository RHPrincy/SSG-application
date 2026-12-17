ALTER POLICY "Anyone can submit an audit request"
ON public.audit_submissions
TO anon, authenticated
WITH CHECK (
  email IS NOT NULL
  AND length(email) BETWEEN 5 AND 320
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND entreprise IS NOT NULL
  AND length(trim(entreprise)) > 0
  AND length(entreprise) <= 200
  AND (prenom IS NULL OR length(prenom) <= 100)
  AND (nom IS NULL OR length(nom) <= 100)
  AND (secteur IS NULL OR length(secteur) <= 200)
  AND (tache1 IS NULL OR length(tache1) <= 2000)
  AND (tache2 IS NULL OR length(tache2) <= 2000)
  AND (tache3 IS NULL OR length(tache3) <= 2000)
  AND (base_connaissances IS NULL OR length(base_connaissances) <= 5000)
  AND (critere_reussite IS NULL OR length(critere_reussite) <= 2000)
);

-- Regression tests evaluate the installed policy without inserting test leads.
DO $tests$
DECLARE
  predicate text;
  policy_roles name[];
  allowed boolean;
  sample jsonb;
  field_name text;
  field_limit integer;
  valid_sample jsonb := '{"email":"audit@example.org","entreprise":"Entreprise test"}'::jsonb;
BEGIN
  SELECT with_check, roles INTO predicate, policy_roles
  FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'audit_submissions'
    AND policyname = 'Anyone can submit an audit request' AND cmd = 'INSERT';
  IF predicate IS NULL OR NOT (policy_roles @> ARRAY['anon','authenticated']::name[]) THEN
    RAISE EXCEPTION 'Public audit submission access must be preserved';
  END IF;

  EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
    INTO allowed USING valid_sample;
  IF NOT allowed THEN RAISE EXCEPTION 'Valid anonymous audit must be accepted'; END IF;

  FOR sample IN SELECT value FROM jsonb_array_elements('[
    {"email":"invalid-email","entreprise":"Entreprise test"},
    {"email":null,"entreprise":"Entreprise test"},
    {"email":"audit@example.org","entreprise":"   "},
    {"email":"audit@example.org","entreprise":null}
  ]'::jsonb)
  LOOP
    EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
      INTO allowed USING sample;
    IF allowed THEN RAISE EXCEPTION 'Invalid email or company must be refused'; END IF;
  END LOOP;

  FOR field_name, field_limit IN
    SELECT * FROM (VALUES ('prenom',100),('nom',100),('secteur',200),('entreprise',200),
      ('tache1',2000),('tache2',2000),('tache3',2000),
      ('base_connaissances',5000),('critere_reussite',2000)) AS limits(field_name,field_limit)
  LOOP
    sample := valid_sample || jsonb_build_object(field_name, repeat('a', field_limit));
    EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
      INTO allowed USING sample;
    IF NOT allowed THEN RAISE EXCEPTION 'Exact length limit must be accepted for %', field_name; END IF;
    sample := valid_sample || jsonb_build_object(field_name, repeat('a', field_limit + 1));
    EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
      INTO allowed USING sample;
    IF allowed THEN RAISE EXCEPTION 'Excessive length must be refused for %', field_name; END IF;
  END LOOP;

  sample := valid_sample || jsonb_build_object('email', repeat('a',308) || '@example.org');
  EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
    INTO allowed USING sample;
  IF NOT allowed THEN RAISE EXCEPTION '320-character email must be accepted'; END IF;
  sample := valid_sample || jsonb_build_object('email', repeat('a',309) || '@example.org');
  EXECUTE format('SELECT (%s) IS TRUE FROM jsonb_populate_record(NULL::public.audit_submissions, $1)', predicate)
    INTO allowed USING sample;
  IF allowed THEN RAISE EXCEPTION '321-character email must be refused'; END IF;
END;
$tests$;