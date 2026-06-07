// Vercel / Netlify-compatible serverless function.
// Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID (or ADMIN_CHAT_ID) from env.

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON" });
    }
  }

  const text = body && body.text;
  if (!text) {
    return res.status(400).json({ ok: false, error: "Missing 'text' field" });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || process.env.ADMIN_CHAT_ID;

  if (!botToken) {
    return res.status(500).json({ ok: false, error: "TELEGRAM_BOT_TOKEN is not configured" });
  }
  if (!chatId) {
    return res.status(500).json({ ok: false, error: "TELEGRAM_CHAT_ID is not configured" });
  }

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    const data = await tgRes.json();

    if (data.ok) {
      return res.status(200).json({ ok: true });
    }
    return res.status(502).json({ ok: false, error: data.description || "Telegram API error" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || "Internal server error" });
  }
}
