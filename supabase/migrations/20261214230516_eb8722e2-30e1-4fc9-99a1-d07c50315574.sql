CREATE TABLE public.newsletter_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  episode_number integer NOT NULL UNIQUE,
  subject text NOT NULL,
  content text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  source_campaign_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.newsletter_drafts TO authenticated;
GRANT ALL ON public.newsletter_drafts TO service_role;

ALTER TABLE public.newsletter_drafts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view drafts" ON public.newsletter_drafts
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can create drafts" ON public.newsletter_drafts
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can update drafts" ON public.newsletter_drafts
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can delete drafts" ON public.newsletter_drafts
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE OR REPLACE FUNCTION public.validate_newsletter_draft_status()
RETURNS trigger LANGUAGE plpgsql SET search_path TO '' AS $$
BEGIN
  IF NEW.status NOT IN ('draft', 'sent', 'dismissed') THEN
    RAISE EXCEPTION 'Invalid newsletter draft status: %', NEW.status;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_newsletter_drafts_status
  BEFORE INSERT OR UPDATE ON public.newsletter_drafts
  FOR EACH ROW EXECUTE FUNCTION public.validate_newsletter_draft_status();

CREATE TRIGGER update_newsletter_drafts_updated_at
  BEFORE UPDATE ON public.newsletter_drafts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();