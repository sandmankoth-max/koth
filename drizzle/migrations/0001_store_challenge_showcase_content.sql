CREATE TABLE public.challenge_showcase_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 challenge_id uuid NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
 username text NOT NULL,
 display_name text NOT NULL,
 flip_count integer NOT NULL CHECK (flip_count > 0),
 submitted_at timestamptz NOT NULL,
 sort_order integer NOT NULL,
 UNIQUE(challenge_id, username),
 UNIQUE(challenge_id, sort_order)
);
CREATE INDEX challenge_showcase_entries_challenge_idx ON public.challenge_showcase_entries(challenge_id, sort_order);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.challenge_showcase_entries TO authenticated;
GRANT ALL ON public.challenge_showcase_entries TO service_role;
ALTER TABLE public.challenge_showcase_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "members read showcase content" ON public.challenge_showcase_entries FOR SELECT TO authenticated USING ((select auth.uid()) IS NOT NULL);
CREATE POLICY "admins create showcase content" ON public.challenge_showcase_entries FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "admins update showcase content" ON public.challenge_showcase_entries FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "admins delete showcase content" ON public.challenge_showcase_entries FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
INSERT INTO public.challenge_showcase_entries(challenge_id,username,display_name,flip_count,submitted_at,sort_order)
SELECT '775d0032-c8c7-4d71-97a6-86b5bb5986c8'::uuid, username, username, flips, stamp::timestamptz, position FROM (VALUES
('ahen2',6,'2026-12-12T05:24:00Z',1),('sammy',6,'2026-12-12T02:22:00Z',2),('rj7',5,'2026-12-11T21:20:00Z',3),('niko',5,'2026-12-11T14:18:00Z',4),('j4x',4,'2026-12-11T07:16:00Z',5),('tomo',4,'2026-12-10T23:14:00Z',6),('eli8',3,'2026-12-10T11:12:00Z',7),('zay',3,'2026-12-10T00:10:00Z',8),('milo3',3,'2026-12-09T11:08:00Z',9),('kc11',2,'2026-12-08T23:06:00Z',10),('lex',2,'2026-12-08T10:04:00Z',11),('bryce2',2,'2026-12-07T20:02:00Z',12),('qwin',1,'2026-12-07T05:00:00Z',13),('drew9',1,'2026-12-06T12:58:00Z',14),('jj23',1,'2026-12-05T20:56:00Z',15)
) AS existing(username,flips,stamp,position);