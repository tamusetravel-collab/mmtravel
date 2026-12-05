import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, X, Send } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { tours } from "@/data/tours";

const tourSummaries = tours.map((t) => ({
  slug: t.slug,
  title: t.title,
  excerpt: t.excerpt,
  duration: t.duration,
  tripTypes: t.tripTypes,
}));

type Msg = { role: "user" | "assistant"; content: string };

export const ConciergeChat = () => {
  const { lang, t } = useLang();
  const meridian = useLocation().pathname === "/meridian";
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "assistant", content: t(T.chat.welcome) }]);
    }
  }, [open]); // eslint-disable-line

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-concierge`;
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: next, lang, tours: tourSummaries }),
      });

      if (resp.status === 429) {
        toast.error(lang === "ka" ? "მოთხოვნების ლიმიტი ამოწურულია. სცადეთ ცოტა მოგვიანებით." : "Rate limit reached. Please try again shortly.");
        setLoading(false);
        return;
      }
      if (resp.status === 402) {
        toast.error(lang === "ka" ? "AI კრედიტი ამოიწურა. დაუკავშირდით ადმინისტრატორს." : "AI credits exhausted. Please contact the administrator.");
        setLoading(false);
        return;
      }
      if (!resp.ok || !resp.body) throw new Error("stream failed");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let assistant = "";
      setMessages((p) => [...p, { role: "assistant", content: "" }]);
      let done = false;
      while (!done) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buf += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, idx);
          buf = buf.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") { done = true; break; }
          try {
            const parsed = JSON.parse(json);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              assistant += delta;
              setMessages((p) => p.map((m, i) => (i === p.length - 1 ? { ...m, content: assistant } : m)));
            }
          } catch {
            buf = line + "\n" + buf;
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
      toast.error(lang === "ka" ? "მოხდა შეცდომა. სცადეთ თავიდან." : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button variant="ghost" size="icon"
        onClick={() => setOpen(true)}
        aria-label={t(T.chat.open)}
        className={`fixed z-40 rounded-full grid place-items-center p-0 transition-all hover:bg-gold ${meridian ? "bottom-4 right-4 h-11 w-11 md:bottom-6 md:right-6 md:h-14 md:w-14" : "bottom-20 right-4 h-12 w-12 md:bottom-6 md:right-6 md:h-14 md:w-14"} ${open ? "scale-0" : "scale-100"}`}
        style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
      >
        <MessageSquare className="text-primary-foreground" size={20} />
      </Button>

      <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[min(calc(100vw-32px),400px)] h-[min(80vh,620px)] rounded-2xl bg-card border border-gold/25 shadow-2xl flex flex-col overflow-hidden transition-all origin-bottom-right ${open ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"}`}
        style={{ boxShadow: "var(--shadow-luxe)" }}>
        <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-secondary">
          <div>
            <p className="font-serif text-lg text-foreground leading-none">{t(T.chat.title)}</p>
            <p className="text-[10px] tracking-[0.24em] uppercase text-gold mt-1">{t(T.chat.subtitle)}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="h-11 w-11 shrink-0 text-foreground/60 hover:text-gold" aria-label="Close">
            <X size={18} />
          </Button>
        </div>
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-gold text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm border border-border"
                }`}
              >
                {m.content || (loading && i === messages.length - 1 ? "…" : "")}
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-border bg-card flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={t(T.chat.placeholder)}
            className="min-w-0 flex-1 bg-background border border-border focus:border-gold/60 outline-none rounded-full px-4 py-2 text-base text-foreground placeholder:text-muted-foreground"
            disabled={loading}
          />
          <Button variant="ghost" size="icon"
            onClick={send}
            disabled={loading || !input.trim()}
            className="h-11 w-11 shrink-0 rounded-full grid place-items-center disabled:opacity-40"
            style={{ background: "var(--gradient-gold)" }}
            aria-label="Send"
          >
            <Send size={15} className="text-primary-foreground" />
          </Button>
        </div>
      </div>
    </>
  );
};

// Suppress unused import warning if supabase client not directly used (kept for future)
void supabase;