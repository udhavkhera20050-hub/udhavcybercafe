CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 25),
 email text NOT NULL DEFAULT '' CHECK (char_length(email) <= 255),
 service text NOT NULL CHECK (char_length(service) BETWEEN 1 AND 150),
 message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
 trap text NOT NULL DEFAULT '' CHECK (char_length(trap) <= 200),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC, id);