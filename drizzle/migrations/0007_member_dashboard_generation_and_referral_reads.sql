CREATE OR REPLACE FUNCTION public.get_my_generation_usage()
RETURNS TABLE(report_type text, used bigint)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public
AS $$ SELECT r.report_type, count(*) FROM public.report_generations r WHERE r.user_id = (select auth.uid()) GROUP BY r.report_type; $$;
REVOKE ALL ON FUNCTION public.get_my_generation_usage() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_generation_usage() TO authenticated;

CREATE INDEX IF NOT EXISTS profiles_referral_signup_idx ON public.profiles(referred_by, created_at DESC, id);
CREATE INDEX IF NOT EXISTS payments_user_verified_subscription_idx ON public.payments(user_id, verified_at) WHERE status = 'verified' AND payment_type = 'subscription';

CREATE OR REPLACE FUNCTION public.get_my_referrals(_page integer DEFAULT 0)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
WITH owner AS (SELECT referral_code FROM public.profiles WHERE user_id = (select auth.uid())),
referrals AS (
 SELECT p.id, p.name, p.referral_code, p.created_at,
 (SELECT min(coalesce(pay.verified_at,pay.updated_at)) FROM public.payments pay WHERE pay.user_id=p.user_id AND pay.status='verified' AND pay.payment_type='subscription') AS paid_at
 FROM public.profiles p JOIN owner o ON p.referred_by=o.referral_code
 WHERE p.user_id IS DISTINCT FROM (select auth.uid())
), page_rows AS (SELECT * FROM referrals ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET greatest(0, least(coalesce(_page,0),100000)) * 20)
SELECT jsonb_build_object('total', (SELECT count(*) FROM referrals), 'paid', (SELECT count(*) FROM referrals WHERE paid_at IS NOT NULL), 'rows', coalesce((SELECT jsonb_agg(to_jsonb(page_rows) ORDER BY created_at DESC, id DESC) FROM page_rows),'[]'::jsonb));
$$;
REVOKE ALL ON FUNCTION public.get_my_referrals(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_referrals(integer) TO authenticated;