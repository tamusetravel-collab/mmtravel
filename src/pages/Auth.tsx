import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { useLang } from "@/i18n/LanguageProvider";

const Auth = () => {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin", { replace: true });
    });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setBusy(false);
      if (error) return toast.error(error.message);
      toast.success(
        lang === "ka" ? "ანგარიში შეიქმნა. შედი." : "Account created. You can sign in now."
      );
      setMode("signin");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    navigate("/admin", { replace: true });
  };

  const L = {
    signin: { en: "Admin Sign In", ka: "ადმინის შესვლა" },
    signup: { en: "Create Admin Account", ka: "ადმინის ანგარიშის შექმნა" },
    email: { en: "Email", ka: "ელფოსტა" },
    password: { en: "Password", ka: "პაროლი" },
    submitIn: { en: "Sign in", ka: "შესვლა" },
    submitUp: { en: "Sign up", ka: "რეგისტრაცია" },
    toggleToUp: { en: "Need an account? Sign up", ka: "არ გაქვს ანგარიში? დარეგისტრირდი" },
    toggleToIn: { en: "Have an account? Sign in", ka: "გაქვს ანგარიში? შედი" },
  };
  const p = (v: { en: string; ka: string }) => (lang === "ka" ? v.ka : v.en);

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <Seo title="Sign in | MM Travel Georgia" description="Account sign in" path="/auth" locale="en_US" noindex />
      <div className="container-luxe max-w-md">
        <Reveal>
          <p className="eyebrow mb-4">Admin</p>
          <h1 className="font-serif text-3xl md:text-4xl text-ivory">
            {p(mode === "signin" ? L.signin : L.signup)}
          </h1>
          <form onSubmit={handleSubmit} className="mt-8 bg-card border border-gold/15 rounded-sm p-8 space-y-5">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p(L.email)}</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p(L.password)}</label>
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <button type="submit" disabled={busy} className="btn-gold w-full">
              {p(mode === "signin" ? L.submitIn : L.submitUp)}
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="w-full text-xs text-muted-foreground hover:text-gold"
            >
              {p(mode === "signin" ? L.toggleToUp : L.toggleToIn)}
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Auth;
