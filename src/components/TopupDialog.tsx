import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { CheckCircle2, CreditCard, Sparkles, Lock } from "lucide-react";
import RazorpayCheckoutButton from "@/components/RazorpayCheckoutButton";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";
import { canPurchaseTopup, PRO_UPGRADE_PRICE } from '@/lib/topupAccess';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export default function TopupDialog({ open, onOpenChange, onSuccess }: Props) {
  const { user, profile, refreshProfile, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (open && !loading && !user) {
      toast.error("Please sign in to purchase AI credits");
    }
  }, [open, loading, user]);

  const redirectParam = encodeURIComponent(location.pathname + location.search);
  const eligible = canPurchaseTopup(profile);

  if (user && !eligible && !loading) return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Upgrade to Pro first</DialogTitle>
          <DialogDescription>Activate Pro for ₹{PRO_UPGRADE_PRICE} for 12 months before purchasing extra AI credits.</DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">Pro includes 3 generations per tool. Once Pro is active, you can buy ₹499 top-ups.</p>
        <Button onClick={() => { onOpenChange(false); navigate('/subscription'); }}>Upgrade to Pro — ₹{PRO_UPGRADE_PRICE}</Button>
      </DialogContent>
    </Dialog>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" /> Top-up AI Credits
          </DialogTitle>
          <DialogDescription>
            Add 3 full-report generations and 5 generations to each other per-tool balance.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-primary/10 rounded-xl p-4 text-center">
            <p className="text-3xl font-extrabold text-primary">₹499</p>
            <p className="text-sm text-muted-foreground mt-1">Premium AI Top-Up add-on</p>
          </div>
          <ul className="text-sm space-y-2">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Internship Report Generator: <b>+3 generations</b></li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Every other AI tool: <b>+5 generations each</b></li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Added instantly on top of your current balance</li>
            <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-amber-500" /> Available only for Premium members</li>
          </ul>
          {user && eligible && !loading ? (
            <RazorpayCheckoutButton
              amount={499}
              userId={user.id}
              paymentType="topup"
              description="Smartlio AI Credits Top-up (+3 generations)"
              prefill={{
                name: profile?.name || "",
                email: profile?.email || user.email || "",
                contact: (profile?.mobile || "").replace(/\D/g, "").slice(-10),
              }}
              className="w-full"
              onSuccess={async () => {
                await refreshProfile();
                onSuccess?.();
                onOpenChange(false);
              }}
            >
              Pay ₹499 with Razorpay
            </RazorpayCheckoutButton>
          ) : (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-center space-y-3">
              <div className="flex items-center justify-center gap-2 text-amber-700 font-semibold text-sm">
                <Lock className="h-4 w-4" /> Sign in required
              </div>
              <p className="text-xs text-muted-foreground">
                You need a Smartlio account to purchase AI credits.
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    onOpenChange(false);
                    navigate(`/login?redirect=${redirectParam}`);
                  }}
                >
                  Login
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    onOpenChange(false);
                    navigate(`/signup?redirect=${redirectParam}`);
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
