export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Solo POST' });
  const { nombre, servicio, fecha, hora } = req.body || {};
  const r = await fetch('https://api.onesignal.com/notifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Basic ' + process.env.ONESIGNAL_API_KEY },
    body: JSON.stringify({
      app_id: process.env.ONESIGNAL_APP_ID,
      included_segments: ["All"],
      headings: { en: "LASH Isa 💖" },
      contents: { en: `Nueva cita 🎀 ${nombre} - ${servicio} el ${fecha} a las ${hora}` },
      ios_sound: "default",
      android_sound: "default"
    })
  });
  const j = await r.json();
  return res.status(200).json(j);
}
