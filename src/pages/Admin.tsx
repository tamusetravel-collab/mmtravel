import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Trash2, CheckCircle2, LogOut, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";

interface Registration {
  id: string;
  full_name: string;
  phone: string;
  tour: string;
  status: string;
  language: string;
  created_at: string;
}

const Admin = () => {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [rows, setRows] = useState<Registration[]>([]);

  const p = (en: string, ka: string) => (lang === "ka" ? ka : en);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        navigate("/auth", { replace: true });
        return;
      }
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!mounted) return;
      if (!roleRow) {
        setChecking(false);
        setIsAdmin(false);
        return;
      }
      setIsAdmin(true);
      setChecking(false);
      await load();
    })();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("registrations")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setRows((data ?? []) as Registration[]);
  };

  const markContacted = async (id: string) => {
    const { error } = await supabase
      .from("registrations")
      .update({ status: "contacted" })
      .eq("id", id);
    if (error) return toast.error(error.message);
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status: "contacted" } : x)));
  };

  const remove = async (id: string) => {
    if (!confirm(p("Delete this registration?", "წავშალო ეს რეგისტრაცია?"))) return;
    const { error } = await supabase.from("registrations").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setRows((r) => r.filter((x) => x.id !== id));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  if (checking) {
    return (
      <div className="pt-28 pb-24 container-luxe">
        <Seo title="Admin | MM Travel Georgia" description="Admin area" path="/admin" locale="en_US" noindex />
        <p className="text-muted-foreground">{p("Loading…", "იტვირთება…")}</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-28 pb-24 container-luxe max-w-lg">
        <Seo title="Admin | MM Travel Georgia" description="Admin area" path="/admin" locale="en_US" noindex />
        <Reveal>
          <p className="eyebrow mb-4">Admin</p>
          <h1 className="font-serif text-3xl text-ivory">
            {p("Access denied", "წვდომა შეზღუდულია")}
          </h1>
          <p className="mt-4 text-muted-foreground">
            {p(
              "This account is not an admin. Ask the site owner to grant admin access.",
              "ეს ანგარიში არ არის ადმინი. მიმართეთ მფლობელს ადმინის უფლების მისანიჭებლად."
            )}
          </p>
          <button onClick={signOut} className="btn-gold mt-6">
            {p("Sign out", "გასვლა")}
          </button>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      <Seo title="Admin | MM Travel Georgia" description="Admin area" path="/admin" locale="en_US" noindex />
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="eyebrow mb-3">Admin</p>
            <h1 className="font-serif text-3xl md:text-4xl text-ivory">
              {p("Registrations", "რეგისტრაციები")}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {rows.length} {p("total", "სულ")}
            </p>
          </Reveal>
          <div className="flex gap-3">
            <button
              onClick={load}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:opacity-80"
            >
              <RefreshCw size={14} /> {p("Refresh", "განახლება")}
            </button>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold"
            >
              <LogOut size={14} /> {p("Sign out", "გასვლა")}
            </button>
          </div>
        </div>

        <div className="mt-10 bg-card border border-gold/15 rounded-sm overflow-hidden">
          {loading ? (
            <p className="p-6 text-muted-foreground text-sm">{p("Loading…", "იტვირთება…")}</p>
          ) : rows.length === 0 ? (
            <p className="p-6 text-muted-foreground text-sm">
              {p("No registrations yet.", "ჯერჯერობით რეგისტრაცია არ არის.")}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-background/60 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <tr>
                    <th className="text-left px-4 py-3">{p("Date", "თარიღი")}</th>
                    <th className="text-left px-4 py-3">{p("Name", "სახელი")}</th>
                    <th className="text-left px-4 py-3">{p("Phone", "ტელეფონი")}</th>
                    <th className="text-left px-4 py-3">{p("Tour", "ტური")}</th>
                    <th className="text-left px-4 py-3">{p("Status", "სტატუსი")}</th>
                    <th className="text-right px-4 py-3">{p("Actions", "მოქმედება")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10">
                  {rows.map((r) => (
                    <tr key={r.id} className="hover:bg-background/40">
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {new Date(r.created_at).toLocaleString(lang === "ka" ? "ka-GE" : "en-GB")}
                      </td>
                      <td className="px-4 py-3 text-ivory">{r.full_name}</td>
                      <td className="px-4 py-3">
                        <a href={`tel:${r.phone}`} className="text-gold hover:underline">
                          {r.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-ivory">{r.tour}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-full ${
                            r.status === "contacted"
                              ? "bg-gold/15 text-gold"
                              : "bg-background/70 text-muted-foreground"
                          }`}
                        >
                          {r.status === "contacted" ? p("Contacted", "დაკავშირებული") : p("New", "ახალი")}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-3">
                          {r.status !== "contacted" && (
                            <button
                              onClick={() => markContacted(r.id)}
                              className="text-gold hover:opacity-80"
                              title={p("Mark as contacted", "მონიშნე დაკავშირებულად")}
                            >
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => remove(r.id)}
                            className="text-destructive/80 hover:text-destructive"
                            title={p("Delete", "წაშლა")}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
