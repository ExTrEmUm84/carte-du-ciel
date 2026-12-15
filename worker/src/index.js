// Relais des messages du site « Carte du ciel » vers une boîte e-mail, via Resend.
// L'adresse de destination (DEST) et la clé (RESEND_KEY) sont des secrets : jamais dans le code.
const json = (body, status, origin) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    ...(origin ? { "access-control-allow-origin": origin, "vary": "Origin" } : {}),
  },
});

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const allowed = (env.ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const origin = req.headers.get("origin") || "";
    const ok = allowed.includes(origin) ? origin : "";

    if (req.method === "OPTIONS") {
      return new Response(null, { status: ok ? 204 : 403, headers: ok ? {
        "access-control-allow-origin": ok, "access-control-allow-methods": "POST",
        "access-control-allow-headers": "content-type", "access-control-max-age": "86400", "vary": "Origin",
      } : {} });
    }
    if (url.pathname !== "/message" || req.method !== "POST") return json({ error: "introuvable" }, 404, ok);
    if (!ok) return json({ error: "origine refusée" }, 403, "");

    const ip = req.headers.get("cf-connecting-ip") || "?";
    if (env.LIMIT) {
      const { success } = await env.LIMIT.limit({ key: ip });
      if (!success) return json({ error: "Trop de messages d'affilée, réessayez dans une minute." }, 429, ok);
    }

    let d;
    try { d = await req.json(); } catch { return json({ error: "requête illisible" }, 400, ok); }
    const s = v => (typeof v === "string" ? v.trim() : "");
    const name = s(d.name).slice(0, 80), email = s(d.email).slice(0, 120), message = s(d.message), trap = s(d.website);
    const elapsed = Number(d.elapsed) || 0;

    // Pièges à robots : champ caché rempli ou envoi trop rapide → on fait semblant d'accepter.
    if (trap || elapsed < 3000) return json({ ok: true }, 200, ok);
    if (message.length < 3) return json({ error: "Le message est vide." }, 400, ok);
    if (message.length > 3000) return json({ error: "Le message est trop long (3000 caractères au plus)." }, 400, ok);
    const mailOk = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email);
    if (email && !mailOk) return json({ error: "L'adresse e-mail ne semble pas valide." }, 400, ok);

    if (!env.RESEND_KEY || !env.DEST) return json({ error: "La messagerie n'est pas encore branchée." }, 503, ok);

    const text = [
      `Message laissé sur la Carte du ciel`,
      ``,
      `Nom : ${name || "(non indiqué)"}`,
      `E-mail : ${email || "(non indiqué)"}`,
      `Page : ${s(d.page).slice(0, 200) || origin}`,
      ``,
      message,
    ].join("\n");

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "authorization": `Bearer ${env.RESEND_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: "Carte du ciel <onboarding@resend.dev>",
        to: [env.DEST],
        subject: `Carte du ciel — message de ${name || "un visiteur"}`,
        text,
        ...(mailOk ? { reply_to: email } : {}),
      }),
    });
    if (!r.ok) {
      console.log("resend", r.status, (await r.text()).slice(0, 300));
      return json({ error: "L'envoi a échoué, réessayez plus tard." }, 502, ok);
    }
    return json({ ok: true }, 200, ok);
  },
};
