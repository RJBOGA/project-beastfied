DROP POLICY IF EXISTS settings_public ON public.store_settings;
DROP POLICY IF EXISTS settings_team ON public.store_settings;
CREATE POLICY settings_read ON public.store_settings FOR SELECT TO anon, authenticated USING (id = true);