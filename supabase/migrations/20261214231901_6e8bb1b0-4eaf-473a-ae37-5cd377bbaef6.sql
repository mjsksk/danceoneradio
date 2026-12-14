REVOKE ALL ON public.newsletter_drafts FROM anon, authenticated;
DROP POLICY IF EXISTS "Admins can view drafts" ON public.newsletter_drafts;
DROP POLICY IF EXISTS "Admins can create drafts" ON public.newsletter_drafts;
DROP POLICY IF EXISTS "Admins can update drafts" ON public.newsletter_drafts;
DROP POLICY IF EXISTS "Admins can delete drafts" ON public.newsletter_drafts;
CREATE POLICY "No direct access to drafts" ON public.newsletter_drafts FOR ALL TO public USING (false) WITH CHECK (false);