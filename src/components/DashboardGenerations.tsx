import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { DASHBOARD_TOOLS, generationsLeft, quickGenerationsLeft } from '@/lib/dashboardGenerations';
import { canPurchaseTopup } from '@/lib/topupAccess';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import TopupDialog from '@/components/TopupDialog';

export default function DashboardGenerations() {
  const { user, profile, refreshProfile } = useAuth();
  const [topupOpen, setTopupOpen] = useState(false);
  const query = useQuery({
    queryKey: ['dashboard-generations', user?.id, profile?.subscription_status, profile?.ai_credits],
    enabled: !!user && !!profile,
    queryFn: async () => {
      const [balances, usage] = await Promise.all([
        supabase.from('tool_credits').select('tool_key, credits').eq('user_id', user!.id).limit(50),
        supabase.rpc('get_my_generation_usage'),
      ]);
      if (balances.error) throw balances.error;
      if (usage.error) throw usage.error;
      return { credits: new Map(balances.data.map(row => [row.tool_key, row.credits])), used: new Map(usage.data.map(row => [row.report_type, Number(row.used)])) };
    },
  });
  const aiTools = DASHBOARD_TOOLS.filter(tool => tool.key !== 'full');
  const isPro = profile?.subscription_status === 'active';
  const aiBalances = aiTools.map(tool => ({ ...tool, left: generationsLeft(isPro, query.data?.credits.get(tool.key), query.data?.used.get(tool.key) ?? 0) }));
  const aiTotal = aiBalances.reduce((sum, tool) => sum + tool.left, 0);
  return <Card>
    <CardHeader className="flex flex-row items-center justify-between gap-3"><CardTitle className="text-lg">Generations left</CardTitle><Button size="sm" variant="outline" disabled={query.isFetching} onClick={async () => { await refreshProfile(); await query.refetch(); }}>Refresh balances</Button></CardHeader>
    <CardContent className="space-y-4">
      {query.isPending ? <p role="status">Loading generation balances…</p> : query.isError ? <div role="alert"><p>Could not load your generation balances.</p><Button onClick={() => query.refetch()} variant="outline">Retry balances</Button></div> : <>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/generate" className="rounded-xl border border-primary/20 bg-primary/5 p-4 hover:border-primary" data-testid="balance-full">
            <p className="text-3xl font-bold text-primary">{generationsLeft(canPurchaseTopup(profile), query.data?.credits.get('full'), query.data?.used.get('full') ?? 0)}</p>
            <p className="font-semibold mt-2">Report Generations</p>
            <p className="text-xs text-muted-foreground mt-1">Full reports left</p>
          </Link>
          <Link to="/ai-tools" className="rounded-xl border border-secondary/20 bg-secondary/5 p-4 hover:border-secondary" data-testid="balance-ai-tools">
            <p className="text-3xl font-bold text-secondary">{aiTotal}</p>
            <p className="font-semibold mt-2">AI Tools</p>
            <p className="text-xs text-muted-foreground mt-1">Total left across {aiTools.length} tools</p>
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">AI Tools is a total of separate tool balances, not one shared allowance. A verified top-up adds 3 full reports and 5 generations per AI tool.</p>
        <details className="text-sm">
          <summary className="cursor-pointer font-medium">View AI tool balances</summary>
          <ul className="mt-2 divide-y">{aiBalances.map(tool => <li key={tool.key} className="flex justify-between gap-3 py-2"><Link to={tool.path} className="text-primary">{tool.label}</Link><span>{tool.left} left</span></li>)}</ul>
        </details>
        <p className="text-xs text-muted-foreground"><Link to="/ai-report" className="underline">Quick reports: {quickGenerationsLeft(isPro, profile?.ai_credits ?? 0, query.data?.used.get('quick') ?? 0)} left</Link> — separate older balance; per-tool top-ups do not increase it.</p>
      </>}
      {canPurchaseTopup(profile) ? <Button onClick={() => setTopupOpen(true)}>Top up generations — ₹499</Button> : <Button asChild><Link to="/subscription">Activate Pro before topping up</Link></Button>}
      <TopupDialog open={topupOpen} onOpenChange={setTopupOpen} onSuccess={() => query.refetch()} />
    </CardContent>
  </Card>;
}
