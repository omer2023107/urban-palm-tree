module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const token = process.env.9030718336:AAHEwE_X7FN7vHRn6ZVjxqwnaaWHXzYxShE;
  const chatId = process.env.8433474667;
  if (!token || !chatId) {
    return res.status(503).json({ error: 'Telegram env vars not configured' });
  }
  try {
    const { full_report, candidate_name, score, verdict } = req.body || {};
    const text = (full_report || `متقدم: ${candidate_name} | ${score} | ${verdict}`).slice(0, 4000);
    const tgResp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    if (!tgResp.ok) {
      return res.status(502).json({ error: 'Telegram API error' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
};
