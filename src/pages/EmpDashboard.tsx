import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/Layout";
import MemberReferrals from "@/components/MemberReferrals";
import { useMemberReferrals } from "@/hooks/useMemberReferrals";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, Clock, MessageCircle, TrendingUp, Copy, Share2 } from "lucide-react";
import { toast } from "sonner";

const EmpDashboard = () => {
  const { user, profile, loading } = useAuth();
  const referrals = useMemberReferrals();
  if (loading) return (
    <Layout>
      <div className="flex justify-center py-20">
        <div className="h-8 w-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  if (!user) return <Navigate to="/login" replace />;

  // Check if user is in career program (has career progress)
  if (!profile || profile.subscription_status !== "active") {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center max-w-lg">
          <Users className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">EMP Dashboard</h1>
          <p className="text-muted-foreground mb-6">You need an active subscription to access the EMP dashboard.</p>
          <Link to="/career-program">
            <Button className="bg-gradient-primary font-semibold">Join Career Program</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const total = referrals.data?.total ?? 0;
  const paid = referrals.data?.paid ?? 0;
  const referralLink = `https://smartlio.in/signup?ref=${profile.referral_code}`;

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success("Referral link copied!");
  };

  const shareOnWhatsApp = () => {
    const message = encodeURIComponent(
      `🚀 Join Smartlio - India's AI Career Tools & Jobs Platform!\n\n✅ Government & private jobs across India\n✅ AI-powered search & tools\n✅ Career program with earning opportunities\n\n💰 Use my referral code *${profile.referral_code}* to get Premium at ₹83.25/m!\n\n👉 ${referralLink}`
    );
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  return (
    <Layout>
      <div className="container mx-auto px-3 md:px-4 py-4 pb-24 md:pb-8 max-w-4xl animate-fade-in">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl md:text-2xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              EMP Dashboard
            </h1>
            <Badge variant="outline" className="text-xs font-semibold">
              {profile.referral_code}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">Track your referrals & grow your network</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="border-border/40">
            <CardContent className="p-3 text-center">
              <Users className="h-5 w-5 text-primary mx-auto mb-1" />
              <p className="text-2xl font-bold">{referrals.isPending ? "…" : total}</p>
              <p className="text-[10px] text-muted-foreground">Total Leads</p>
            </CardContent>
          </Card>
          <Card className="border-border/40">
            <CardContent className="p-3 text-center">
              <Clock className="h-5 w-5 text-amber-500 mx-auto mb-1" />
              <p className="text-2xl font-bold">{referrals.isPending ? "…" : total - paid}</p>
              <p className="text-[10px] text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="border-border/40">
            <CardContent className="p-3 text-center">
              <CheckCircle className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
              <p className="text-2xl font-bold">{referrals.isPending ? "…" : paid}</p>
              <p className="text-[10px] text-muted-foreground">Converted</p>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link & Share */}
        <Card className="mb-6 border-border/40 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardContent className="p-4">
            <p className="text-xs font-semibold mb-2">Your Referral Link</p>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 bg-background rounded-lg px-3 py-2 text-xs text-muted-foreground truncate border border-border/60">
                {referralLink}
              </div>
              <Button size="sm" variant="outline" onClick={copyReferralLink} className="shrink-0">
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={shareOnWhatsApp} className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs flex-1">
                <MessageCircle className="h-3.5 w-3.5" /> Share on WhatsApp
              </Button>
              <Button size="sm" variant="outline" onClick={copyReferralLink} className="gap-1.5 text-xs">
                <Share2 className="h-3.5 w-3.5" /> Copy Link
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Earnings Summary */}
        <Card className="mb-6 border-border/40">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Estimated Earnings</p>
                <p className="text-2xl font-bold text-primary">₹{paid * 400}</p>
                <p className="text-[10px] text-muted-foreground">₹400 per conversion (Level 1)</p>
              </div>
              <TrendingUp className="h-10 w-10 text-primary/20" />
            </div>
          </CardContent>
        </Card>

        <MemberReferrals />
      </div>
    </Layout>
  );
};

export default EmpDashboard;
