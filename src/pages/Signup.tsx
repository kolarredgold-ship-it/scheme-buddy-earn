import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { whatsappSignupDetails } from "@/lib/whatsappSignup";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

const getPasswordStrength = (password: string) => {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score: 1, label: "Weak", color: "bg-red-500" };
  if (score <= 2) return { score: 2, label: "Fair", color: "bg-orange-500" };
  if (score <= 3) return { score: 3, label: "Good", color: "bg-yellow-500" };
  if (score <= 4) return { score: 4, label: "Strong", color: "bg-emerald-500" };
  return { score: 5, label: "Very Strong", color: "bg-green-600" };
};

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [referralSkipped, setReferralSkipped] = useState(false);
  const [referralError, setReferralError] = useState("");
  const [validatingRef, setValidatingRef] = useState(false);
  const [refValid, setRefValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const redirectTo = new URLSearchParams(window.location.search).get("redirect") || "/subscription";

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const validateReferral = async (code: string): Promise<boolean> => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setReferralError("");
      setRefValid(false);
      return true;
    }
    if (trimmed === "WELCOME") {
      setReferralError("");
      setRefValid(true);
      return true;
    }
    if (!/^[A-Z0-9]{4,14}$/.test(trimmed)) {
      setReferralError("Invalid format. Enter the referral code exactly as shared with you.");
      setRefValid(false);
      return false;
    }
    setValidatingRef(true);
    const { data, error } = await supabase.rpc("referral_code_exists", { _code: trimmed });
    setValidatingRef(false);
    if (error || !data) {
      setReferralError("Referral code not found. Please check and try again.");
      setRefValid(false);
      return false;
    }
    setReferralError("");
    setRefValid(true);
    return true;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    let whatsappDetails: ReturnType<typeof whatsappSignupDetails>;
    try {
      whatsappDetails = whatsappSignupDetails(whatsappPhone, whatsappOptIn);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Please check your WhatsApp details.");
      return;
    }
    if (!password) {
      toast.error("Please enter a password");
      return;
    }
    if (referralCode.trim()) {
      const ok = await validateReferral(referralCode);
      if (!ok) {
        toast.error("Please fix the referral code before continuing");
        return;
      }
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          ...whatsappDetails,
          referred_by: referralCode.trim().toUpperCase() || undefined,
        },
      },
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Account created!");
      void trackEvent("signup_completed", referralCode.trim() ? "referral" : "direct");
      navigate(redirectTo);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Brand panel — desktop only */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-secondary via-primary to-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_50%),radial-gradient(circle_at_80%_60%,white,transparent_40%)]" />
        <div className="relative">
          <div className="h-14 w-14 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mb-8">
            <span className="text-primary-foreground font-bold text-2xl" style={{ fontFamily: 'Space Grotesk' }}>T</span>
          </div>
          <h2 className="text-4xl font-extrabold leading-tight max-w-md">Join Smartlio in seconds.</h2>
          <p className="mt-4 text-lg text-primary-foreground/85 max-w-md">Get 1 free AI generation per tool, browse government and private jobs, and earn ₹400 per Premium referral.</p>
          <ul className="mt-8 space-y-3 text-primary-foreground/90 text-sm">
            <li className="flex items-center gap-2">✓ 1 free AI generation per tool</li>
            <li className="flex items-center gap-2">✓ Premium at ₹83.25/month (billed annually)</li>
            <li className="flex items-center gap-2">✓ 3-level referral earnings up to ₹550</li>
          </ul>
        </div>
        <p className="relative text-xs text-primary-foreground/60">© Smartlio · Secure sign-up</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md relative shadow-xl border-border/60">
        <Link to="/" className="absolute left-4 top-4 p-2 rounded-full hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
        </Link>
        <CardHeader className="text-center">
          <div className="mx-auto h-12 w-12 rounded-xl bg-primary flex items-center justify-center mb-4">
            <span className="text-primary-foreground font-bold text-xl" style={{ fontFamily: 'Space Grotesk' }}>T</span>
          </div>
          <h1 className="text-2xl font-semibold leading-none tracking-tight">Create your Smartlio account</h1>
          <CardDescription>Free to join — jobs &amp; AI student tools</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-3">
              <div className="space-y-2">
                <label htmlFor="signup-whatsapp" className="text-sm font-medium">WhatsApp number (optional)</label>
                <Input
                  id="signup-whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="10-digit Indian mobile number"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  aria-describedby="signup-whatsapp-info"
                />
                <p id="signup-whatsapp-info" className="text-xs text-muted-foreground">India (+91). You can sign up without a WhatsApp number.</p>
              </div>
              <label className="flex items-start gap-2 text-sm leading-relaxed">
                <input type="checkbox" checked={whatsappOptIn} onChange={(e) => setWhatsappOptIn(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-primary" />
                <span>I agree to receive a signup welcome message and one reminder after 24 hours if I haven't completed registration, on WhatsApp.</span>
              </label>
              <p className="text-xs text-muted-foreground">Optional. Automatic WhatsApp messages are not active yet.</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {/* Password Strength Indicator */}
              {password && (
                <div className="space-y-1.5 animate-fade-in">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength.score ? strength.color : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs font-medium ${
                    strength.score <= 1 ? "text-red-500" :
                    strength.score <= 2 ? "text-orange-500" :
                    strength.score <= 3 ? "text-yellow-600" :
                    "text-emerald-600"
                  }`}>
                    {strength.label}
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Referral Code (optional)</label>
                {!referralSkipped && (
                  <button
                    type="button"
                    onClick={() => {
                      setReferralSkipped(true);
                      setReferralCode("");
                      setReferralError("");
                      setRefValid(false);
                    }}
                    className="text-xs text-primary hover:underline"
                  >
                    I don't have one
                  </button>
                )}
              </div>
              {referralSkipped ? (
                <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-muted px-3 py-2">
                  <span className="text-sm text-muted-foreground">No referral code applied</span>
                  <button
                    type="button"
                    onClick={() => setReferralSkipped(false)}
                    className="text-xs text-primary font-medium hover:underline"
                  >
                    Add code
                  </button>
                </div>
              ) : (
                <>
                  <Input
                    placeholder="e.g. TRABC123"
                    value={referralCode}
                    onChange={(e) => {
                      setReferralCode(e.target.value.toUpperCase());
                      setReferralError("");
                      setRefValid(false);
                    }}
                    onBlur={() => referralCode.trim() && validateReferral(referralCode)}
                    className={referralError ? "border-red-500" : refValid ? "border-emerald-500" : ""}
                  />
                  {validatingRef && <p className="text-xs text-muted-foreground">Checking code…</p>}
                  {referralError && <p className="text-xs text-red-500 font-medium">{referralError}</p>}
                  {refValid && !referralError && (
                    <p className="text-xs text-emerald-600 font-medium">✓ Valid code applied</p>
                  )}
                  <p className="text-xs text-muted-foreground">Referred by a friend? Add their code so they earn rewards when you go Premium.</p>
                </>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Sign In</Link>
          </p>
        </CardContent>
      </Card>
      </div>
    </div>

  );
};

export default Signup;
