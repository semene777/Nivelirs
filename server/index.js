const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// POST /api/send-message — proxy to Telegram Bot API
app.post("/api/send-message", async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ ok: false, error: "Missing 'text' field" });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId =
        process.env.TELEGRAM_CHAT_ID ||
        process.env.ADMIN_CHAT_ID ||
        process.env.VITE_TELEGRAM_CHAT_ID;

    if (!botToken || botToken === "your_bot_token_here") {
        return res.status(500).json({ ok: false, error: "TELEGRAM_BOT_TOKEN is not configured" });
    }
    if (!chatId || chatId === "your_chat_id_here") {
        return res.status(500).json({ ok: false, error: "TELEGRAM_CHAT_ID or ADMIN_CHAT_ID is not configured" });
    }

    try {
        const response = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: chatId,
                    text,
                    parse_mode: "HTML",
                }),
            }
        );

        const data = await response.json();

        if (data.ok) {
            return res.json({ ok: true });
        } else {
            console.error("Telegram API error:", data.description);
            return res.status(502).json({ ok: false, error: data.description });
        }
    } catch (err) {
        console.error("Failed to send message:", err.message);
        return res.status(500).json({ ok: false, error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
