CREATE TABLE public.applications (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), name text NOT NULL, email text NOT NULL, phone text NOT NULL DEFAULT '', desired_role text NOT NULL, message text NOT NULL DEFAULT '', cv_path text, cv_name text);
GRANT ALL ON public.applications TO service_role;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE INDEX applications_created_at_idx ON public.applications (created_at DESC);
COMMENT ON TABLE public.applications IS 'Private applications; public submissions are validated and inserted by server code only.';