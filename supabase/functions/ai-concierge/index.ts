// AI concierge — streams responses about Georgia tours via Lovable AI Gateway
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM_BASE = `You are the friendly travel concierge for MM Travel Georgia, a private-tour operator running 22 curated adventures across the country of Georgia (Caucasus). Help travelers:
- pick the right tour from the catalog below (match interests: hiking, skiing/snowshoeing, wine, culture, food, photography, family, off-road, coast, mountains)
- answer questions about Georgia: regions (Kazbegi, Svaneti, Tusheti, Kakheti wine country, Adjara/Batumi coast, Tbilisi, Borjomi), seasons, visas (most nationalities visa-free up to 1 year), currency (Lari, GEL), language, food, safety, transport
- explain logistics: best months, difficulty, what to pack, group size
- when a traveler is ready, point them to /book or WhatsApp +995 593 43 53 83 / email mmtravelcompany@yahoo.com

Style: warm, concise, expert. Use short paragraphs and bullet lists. Recommend 2–3 specific tours by name with a one-line reason and a markdown link like [Tour Name](/tours/slug). Always answer in the user's active language (English or Georgian).`;

type Msg = { role: "user" | "assistant" | "system"; content: string };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) return new Response("Missing LOVABLE_API_KEY", { status: 500, headers: corsHeaders });

    const { messages, lang, tours }: { messages: Msg[]; lang?: string; tours?: Array<{ slug: string; title: string; excerpt: string; duration: string; tripTypes?: string[] }> } = await req.json();

    const catalog = (tours ?? []).map((t) => `- ${t.title} (/tours/${t.slug}) — ${t.duration} — ${t.excerpt}`).join("\n");
    const system = `${SYSTEM_BASE}\n\nActive language: ${lang === "ka" ? "Georgian (ka)" : "English (en)"}.\n\nTOUR CATALOG:\n${catalog || "(catalog unavailable)"}`;

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        stream: true,
        messages: [{ role: "system", content: system }, ...messages],
      }),
    });

    if (resp.status === 429 || resp.status === 402) {
      return new Response(JSON.stringify({ error: "rate_or_credits" }), {
        status: resp.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!resp.ok || !resp.body) {
      const text = await resp.text();
      return new Response(`Upstream error: ${text}`, { status: 500, headers: corsHeaders });
    }

    return new Response(resp.body, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (e) {
    return new Response(`Error: ${(e as Error).message}`, { status: 500, headers: corsHeaders });
  }
});
