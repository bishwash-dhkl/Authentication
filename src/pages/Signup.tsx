import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Coffee, Eye, EyeOff, Mail, CheckCircle, ShieldCheck, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import PasswordStrengthIndicator from "@/components/PasswordStrengthIndicator";
import { validatePassword } from "@/lib/password";

const Signup = () => {
  const [form, setForm] = useState({
    firstName: "", middleName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const navigate = useNavigate();

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validatePassword(form.password);
    if (errors.length > 0) {
      toast.error("Password must include: " + errors.join(", "));
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: {
          first_name: form.firstName.trim(),
          middle_name: form.middleName.trim() || null,
          last_name: form.lastName.trim(),
          phone: form.phone.trim() || null,
        },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });
    setLoading(false);
    if (error) {
      if (error.message.includes("User already registered") || error.message.includes("already been registered")) {
        toast.error("An account with this email already exists. Please login or reset your password.");
      } else {
        toast.error(error.message);
      }
      return;
    }
    toast.success("Account created! Please check your email to confirm your account.");
    navigate("/login");
  };

  // Resend confirmation email
  const handleResendConfirmation = async () => {
    if (!form.email.trim()) {
      toast.error("Please enter your email first.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: form.email.trim(),
      });
      
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Confirmation email resent! Please check your inbox (and spam folder).");
        setConfirmationSent(true);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to resend confirmation email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-20 pt-24">
      <div className="w-full max-w-md animate-fade-in">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-cafe">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
              <Coffee className="h-7 w-7 text-accent" />
            </div>
            <h1 className="font-display text-2xl font-bold">Create Account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Join Eak Surup Café</p>
          </div>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="middleName">Middle Name <span className="text-muted-foreground">(optional)</span></Label>
              <Input id="middleName" value={form.middleName} onChange={(e) => update("middleName", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone <span className="text-muted-foreground">(optional)</span></Label>
              <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password *</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={(e) => update("password", e.target.value)} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <PasswordStrengthIndicator password={form.password} />
              <p className="text-xs text-muted-foreground">Must include uppercase, lowercase, number, and special character.</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <div className="relative">
                <Input id="confirmPassword" type={showPassword ? "text" : "password"} placeholder="••••••••" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} required />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                <Label className="text-sm text-muted-foreground">Email Verification</Label>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    A confirmation email will be sent when you create your account. Click the link in the email to verify your email address.
                  </p>
                  {confirmationSent && (
                    <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-medium text-sm">Confirmation Email Sent!</span>
                    </div>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleResendConfirmation}
                    disabled={loading || !form.email.trim()}
                    className="flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    {confirmationSent ? "Resend Confirmation Email" : "Send Confirmation Email"}
                  </Button>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="text-center font-medium">Why verify your email?</p>
                  <ul className="list-disc list-inside space-y-0.5 ml-2">
                    <li>Confirms your email address is valid</li>
                    <li>Secures your account with email verification</li>
                    <li>Allows password recovery if needed</li>
                    <li>Enables important account notifications</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                {confirmationSent 
                  ? "Check your email and click the confirmation link, then create your account" 
                  : "A confirmation email will be sent when you create your account"}
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-accent hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
