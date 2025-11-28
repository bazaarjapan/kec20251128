const { randomUUID } = require("crypto");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(500).json({ error: "Missing Supabase env" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const { date, time, guests, seat, name, kana, phone, email, allergy, note } = body || {};
    if (!date || !time || !guests || !name || !phone || !email) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const payload = {
      id: randomUUID(),
      date,
      time,
      guests: Number(guests),
      seat,
      name,
      kana,
      phone,
      email,
      allergy,
      note,
      created_at: new Date().toISOString()
    };

    const resp = await fetch(`${SUPABASE_URL}/rest/v1/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const txt = await resp.text();
      return res.status(500).json({ error: txt || "Supabase insert failed" });
    }

    return res.status(200).json({ id: payload.id, ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Unexpected error" });
  }
};
