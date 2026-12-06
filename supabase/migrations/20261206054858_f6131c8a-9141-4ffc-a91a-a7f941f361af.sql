ALTER FUNCTION public.has_role(uuid, public.app_role) SECURITY INVOKER;
ALTER TABLE public.menu_items DROP CONSTRAINT menu_items_check;
ALTER TABLE public.menu_items ADD CONSTRAINT menu_items_publish_source_check CHECK (NOT published OR source_kind = 'own');
ALTER TABLE public.menu_items ADD COLUMN required_customizations text NOT NULL DEFAULT '', ADD COLUMN optional_customizations text NOT NULL DEFAULT '';