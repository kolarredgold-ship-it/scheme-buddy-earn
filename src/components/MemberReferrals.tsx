import { Link, useSearchParams } from 'react-router-dom';
import { useMemberReferrals } from '@/hooks/useMemberReferrals';
import { referralProgress } from '@/lib/dashboardGenerations';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function MemberReferrals() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(0, Number.parseInt(params.get('referralsPage') || '0', 10) || 0);
  const query = useMemberReferrals(page);
  const stats = referralProgress(query.data?.total ?? 0, query.data?.paid ?? 0);
  const changePage = (next: number) => setParams(previous => {
    const updated = new URLSearchParams(previous);
    updated.set('referralsPage', String(next));
    return updated;
  });
  return <Card>
    <CardHeader className="flex flex-row items-center justify-between gap-3">
      <CardTitle className="text-lg">Career & referred signups</CardTitle>
      <Button variant="outline" size="sm" disabled={query.isFetching} onClick={() => query.refetch()}>Refresh referrals</Button>
    </CardHeader>
    <CardContent className="space-y-4">
      {query.isPending ? <p role="status">Loading referrals…</p> : query.isError ? <div role="alert"><p>Could not load your referrals.</p><Button variant="outline" onClick={() => query.refetch()}>Retry referrals</Button></div> : <>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-muted p-3"><p className="text-2xl font-bold" data-testid="referral-points">{stats.points}</p><p className="text-xs text-muted-foreground">Streak points</p></div>
          <div className="rounded-lg bg-muted p-3"><p className="text-2xl font-bold">{query.data?.total}</p><p className="text-xs text-muted-foreground">Signed up</p></div>
          <div className="rounded-lg bg-muted p-3"><p className="text-2xl font-bold">{stats.conversion.toFixed(0)}%</p><p className="text-xs text-muted-foreground">Paid conversion</p></div>
        </div>
        <Progress value={Math.min(stats.points / 30 * 100, 100)} aria-label="Paid referral progress" />
        <p className="text-sm text-muted-foreground">Each referred user’s first verified Pro payment adds 1 streak point. Renewals and top-ups do not count again. Reach 30 points and 80% paid conversion for eligibility.</p>
        <Badge variant={stats.eligible ? 'default' : 'outline'}>{stats.eligible ? 'Eligible for hiring applications' : `${Math.min(stats.points, 30)}/30 streak points`}</Badge>
        <h3 className="font-semibold text-sm">Who signed up using your referral code</h3>
        {!query.data?.total ? <p className="text-sm text-muted-foreground">No referred signups yet. Share your referral link to get started.</p> : <div className="divide-y">
          {query.data?.rows.map(referral => <div key={referral.id} className="flex flex-wrap justify-between gap-2 py-3">
            <div><p className="font-medium">{referral.name || 'Smartlio member'}</p><p className="text-xs text-muted-foreground">Referral ID: <span className="font-mono">{referral.referral_code}</span></p><p className="text-xs text-muted-foreground">Signed up {new Date(referral.created_at).toLocaleDateString('en-IN')}</p></div>
            <Badge variant={referral.paid_at ? 'default' : 'outline'} className="self-center">{referral.paid_at ? 'Pro payment verified · +1 point' : 'Payment pending'}</Badge>
          </div>)}
          <div className="flex items-center justify-between pt-3"><Button variant="outline" size="sm" disabled={page === 0} onClick={() => changePage(page - 1)}>Previous referrals</Button><span className="text-xs">Page {page + 1}</span><Button variant="outline" size="sm" disabled={(page + 1) * 20 >= (query.data?.total || 0)} onClick={() => changePage(page + 1)}>Next referrals</Button></div>
        </div>}
      </>}
      <Button asChild variant="outline"><Link to="/career-program">Open Career Program</Link></Button>
    </CardContent>
  </Card>;
}
