import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export interface MemberReferral {
  id: string;
  name: string | null;
  referral_code: string;
  created_at: string;
  paid_at: string | null;
}
export interface MemberReferrals {
  total: number;
  paid: number;
  rows: MemberReferral[];
}
export function useMemberReferrals(page = 0) {
  const { user, profile } = useAuth();
  return useQuery({
    queryKey: ['member-referrals', user?.id, page],
    enabled: !!user && !!profile,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_my_referrals', { _page: page });
      if (error) throw error;
      return data as unknown as MemberReferrals;
    },
  });
}
