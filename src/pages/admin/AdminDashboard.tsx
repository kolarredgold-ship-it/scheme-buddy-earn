import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Wallet, Clock, IndianRupee, FileText, UserPlus, CreditCard, Briefcase } from "lucide-react";

const AdminDashboard = () => {
  const { isAdmin, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({ users: 0, schemes: 0, pendingWithdrawals: 0, paidUsers: 0, pendingPayments: 0 });
  const [events, setEvents] = useState({ signups: 0, payments: 0, investors: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) return;
    const fetch = async () => {
      const countEvent = (name: string) =>
        supabase.from("site_events").select("id", { count: "exact", head: true }).eq("event_name", name);

      const [users, schemes, withdrawals, paid, pendingPay, signupEv, payEv, invEv] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("schemes").select("id", { count: "exact", head: true }).in("category", ["govt_jobs", "private_jobs"]),
        supabase.from("withdrawals").select("id", { count: "exact", head: true }).eq("status", "pending"),
        supabase.from("profiles").select("id", { count: "exact", head: true }).eq("subscription_status", "active"),
        supabase.from("payments").select("id", { count: "exact", head: true }).eq("status", "pending"),
        countEvent("signup_completed"),
        countEvent("payment_completed"),
        countEvent("investors_page_view"),
      ]);
      setStats({
        users: users.count || 0,
        schemes: schemes.count || 0,
        pendingWithdrawals: withdrawals.count || 0,
        paidUsers: paid.count || 0,
        pendingPayments: pendingPay.count || 0,
      });
      setEvents({
        signups: signupEv.count || 0,
        payments: payEv.count || 0,
        investors: invEv.count || 0,
      });
      setLoading(false);
    };
    fetch();
  }, [isAdmin]);


  if (authLoading) return <Layout><div className="flex justify-center py-20"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div></Layout>;
  if (!isAdmin) return <Navigate to="/" />;

  const cards = [
    { label: "Total Users", value: stats.users, icon: Users, color: "text-primary", link: "/admin/users" },
    { label: "Paid Users", value: stats.paidUsers, icon: Users, color: "text-secondary", link: "/admin/users" },
    { label: "Pending Payments", value: stats.pendingPayments, icon: IndianRupee, color: "text-accent-foreground", link: "/admin/payments" },
    { label: "Total Jobs", value: stats.schemes, icon: BookOpen, color: "text-accent", link: "/jobs" },
    { label: "Pending Withdrawals", value: stats.pendingWithdrawals, icon: Clock, color: "text-destructive", link: "/admin/withdrawals" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cards.map((c) => (
            <Link key={c.label} to={c.link}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <c.icon className={`h-8 w-8 ${c.color} mb-2`} />
                  <p className="text-2xl font-bold">{loading ? "..." : c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <section className="pt-2">
          <h2 className="text-lg font-semibold mb-3">Visitor tracking</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Signups completed", value: events.signups, icon: UserPlus, color: "text-primary" },
              { label: "Payments completed", value: events.payments, icon: CreditCard, color: "text-secondary" },
              { label: "Investors page visits", value: events.investors, icon: Briefcase, color: "text-accent-foreground" },
            ].map((c) => (
              <Card key={c.label}>
                <CardContent className="p-4">
                  <c.icon className={`h-7 w-7 ${c.color} mb-2`} />
                  <p className="text-2xl font-bold">{loading ? "..." : c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>



        <div className="grid md:grid-cols-4 gap-4 pt-4">
          <Link to="/admin/payments">
            <Card className="hover:shadow-md transition-shadow cursor-pointer p-6 text-center">
              <IndianRupee className="h-8 w-8 mx-auto text-accent-foreground mb-2" />
              <p className="font-semibold">Payment Approvals</p>
            </Card>
          </Link>
          <Link to="/jobs">
            <Card className="hover:shadow-md transition-shadow cursor-pointer p-6 text-center">
              <BookOpen className="h-8 w-8 mx-auto text-primary mb-2" />
              <p className="font-semibold">Browse Jobs</p>
            </Card>
          </Link>
          <Link to="/admin/users">
            <Card className="hover:shadow-md transition-shadow cursor-pointer p-6 text-center">
              <Users className="h-8 w-8 mx-auto text-secondary mb-2" />
              <p className="font-semibold">Manage Users</p>
            </Card>
          </Link>
          <Link to="/admin/withdrawals">
            <Card className="hover:shadow-md transition-shadow cursor-pointer p-6 text-center">
              <Wallet className="h-8 w-8 mx-auto text-accent mb-2" />
              <p className="font-semibold">Manage Withdrawals</p>
            </Card>
          </Link>
          <Link to="/admin/blogs">
            <Card className="hover:shadow-md transition-shadow cursor-pointer p-6 text-center">
              <FileText className="h-8 w-8 mx-auto text-primary mb-2" />
              <p className="font-semibold">Daily Blogs</p>
            </Card>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
