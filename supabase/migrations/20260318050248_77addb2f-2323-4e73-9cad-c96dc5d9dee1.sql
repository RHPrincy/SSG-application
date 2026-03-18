
-- Table pour stocker les soumissions d'audit IA (formulaire public, pas d'auth requise)
CREATE TABLE public.audit_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  prenom TEXT,
  nom TEXT,
  email TEXT NOT NULL,
  entreprise TEXT NOT NULL,
  secteur TEXT,
  taille TEXT,
  outils_ia TEXT[] DEFAULT '{}',
  niveau_ia INTEGER DEFAULT 3,
  base_connaissances TEXT,
  tache1 TEXT,
  tache2 TEXT,
  tache3 TEXT,
  temps_perdu TEXT,
  deleguer_ia TEXT,
  departements TEXT[] DEFAULT '{}',
  logiciels TEXT[] DEFAULT '{}',
  critere_reussite TEXT,
  delai_mvp TEXT,
  budget TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.audit_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public lead gen form)
CREATE POLICY "Anyone can submit an audit request"
  ON public.audit_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only service role can read submissions (admin access via dashboard)
CREATE POLICY "Service role can read submissions"
  ON public.audit_submissions
  FOR SELECT
  TO service_role
  USING (true);
