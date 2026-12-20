CREATE TABLE public.vacancies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL,
  posts text NOT NULL DEFAULT '',
  last_date date NOT NULL,
  official_url text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT vacancies_title_url_key UNIQUE (title, official_url)
);
CREATE INDEX vacancies_last_date_created_idx ON public.vacancies (last_date, created_at DESC);
GRANT SELECT ON public.vacancies TO anon, authenticated;
GRANT ALL ON public.vacancies TO service_role;
ALTER TABLE public.vacancies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read vacancies" ON public.vacancies FOR SELECT TO anon, authenticated USING (true);