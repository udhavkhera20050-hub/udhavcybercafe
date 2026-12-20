CREATE TABLE public.vacancy_write_keys (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  secret_hash text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.vacancy_write_keys TO service_role;
REVOKE ALL ON public.vacancy_write_keys FROM anon, authenticated;
ALTER TABLE public.vacancy_write_keys ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.vacancy_write_keys IS 'SHA-256 hash of the write password used by save_vacancies; no API access.';

CREATE FUNCTION public.save_vacancies(p_secret text, p_rows jsonb)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_hash text;
  v_count integer;
  v_today date := (now() AT TIME ZONE 'Asia/Kolkata')::date;
BEGIN
  SELECT secret_hash INTO v_hash FROM public.vacancy_write_keys WHERE id;
  IF v_hash IS NULL OR p_secret IS NULL OR length(p_secret) < 32
     OR encode(sha256(convert_to(p_secret, 'UTF8')), 'hex') <> v_hash THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  IF p_rows IS NULL OR jsonb_typeof(p_rows) <> 'array' OR jsonb_array_length(p_rows) > 100 THEN
    RAISE EXCEPTION 'invalid rows' USING ERRCODE = '22023';
  END IF;
  WITH incoming AS (
    SELECT btrim(r->>'title') AS title,
           btrim(r->>'organization') AS organization,
           coalesce(btrim(r->>'posts'), '') AS posts,
           (r->>'last_date')::date AS last_date,
           btrim(r->>'official_url') AS official_url,
           nullif(r->>'apply_from', '')::date AS apply_from
    FROM jsonb_array_elements(p_rows) AS r
  ), ins AS (
    INSERT INTO public.vacancies (title, organization, posts, last_date, official_url, apply_from)
    SELECT title, organization, posts, last_date, official_url, apply_from
    FROM incoming
    WHERE length(title) BETWEEN 1 AND 200
      AND length(organization) BETWEEN 1 AND 150
      AND length(posts) <= 200
      AND length(official_url) <= 500
      AND official_url ~* '^https://[a-z0-9.-]+\.(gov|nic|ac|edu|res|bank)\.in(/|\?|$)'
      AND last_date >= v_today AND last_date <= v_today + 180
      AND (apply_from IS NULL OR apply_from <= last_date)
    ON CONFLICT (title, official_url) DO NOTHING
    RETURNING 1
  )
  SELECT count(*) INTO v_count FROM ins;
  RETURN v_count;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.save_vacancies(text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.save_vacancies(text, jsonb) TO anon, authenticated, service_role;