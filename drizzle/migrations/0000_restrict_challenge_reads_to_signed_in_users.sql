DROP POLICY "challenges readable by all" ON public.challenges;
DROP POLICY "admins manage challenges" ON public.challenges;
CREATE POLICY "signed-in members read challenges" ON public.challenges FOR SELECT TO authenticated USING ((select auth.uid()) IS NOT NULL);
CREATE POLICY "admins insert challenges" ON public.challenges FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "admins update challenges" ON public.challenges FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "admins delete challenges" ON public.challenges FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));