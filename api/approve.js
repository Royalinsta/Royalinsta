export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(404).end();
  const secret = process.env.ADMIN_SECRET_KEY || "m9z4q8w2";
  const { key, order } = req.body || {};
  if (key !== secret) return res.status(401).json({ ok: false });

  const apiKey = process.env.SMM_API_KEY;
  const apiUrl = process.env.SMM_API_URL || "https://smmcpan.com/api/v2";
  if (apiKey && order && order.service_id && order.link && order.qty) {
    const params = new URLSearchParams({
      key: apiKey,
      action: "add",
      service: String(order.service_id),
      link: String(order.link),
      quantity: String(order.qty)
    });
    try {
      const r = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString()
      });
      const data = await r.json().catch(() => ({}));
      return res.status(200).json({ ok: true, provider: data });
    } catch (e) {
      return res.status(500).json({ ok: false, message: e.message });
    }
  }
  return res.status(200).json({ ok: true, manual_only: true });
}
//
