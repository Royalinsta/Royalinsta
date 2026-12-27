export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const order = req.body || {};
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const smmApiUrl = process.env.SMM_API_URL || "https://smmcpan.com/api/v2";
  const smmConfigured = Boolean(process.env.SMM_API_KEY);

  if (botToken && chatId) {
    const text =
      `طلب جديد #${order.id || "-"}\n` +
      `الخدمة: ${order.service || "-"}\n` +
      `الباقة: ${order.pkgLabel || order.qty || "-"}\n` +
      `الثمن: ${order.price || "-"} DH\n` +
      `الرابط: ${order.link || "-"}\n` +
      `الاسم: ${order.payer || "-"}\n` +
      `SMM API: ${smmConfigured ? "Configured" : "Missing"} (${smmApiUrl})`;
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text })
      });
    } catch (_) {}
  }
  return res.status(200).json({ ok: true, smmConfigured });
}
