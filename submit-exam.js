module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const token = process.env.9030718336:AAHEwE_X7FN7vHRn6ZVjxqwnaaWHXzYxShE;
  const chatId = process.env.9030718336;
  if (!token || !chatId) {
    return res.status(503).json({ error: 'Telegram env vars not configured' });
  }
  try {
    const { full_report, candidate_name, track, score, verdict, pdf_base64, filename } = req.body || {};
    const caption = `تقرير اختبار الانضمام\nالمتقدم: ${candidate_name || '-'}\nالمجال: ${track || '-'}\nالدرجة: ${score || '-'}\nالقرار: ${verdict || '-'}`.slice(0, 1000);

    if (pdf_base64) {
      const buf = Buffer.from(pdf_base64, 'base64');
      const form = new FormData();
      form.append('chat_id', chatId);
      form.append('caption', caption);
      form.append('document', new Blob([buf], { type: 'application/pdf' }), filename || 'exam-result.pdf');

      const docResp = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
        method: 'POST',
        body: form
      });
      if (docResp.ok) {
        return res.status(200).json({ ok: true, mode: 'pdf' });
      }
    }

    const text = (full_report || caption).slice(0, 4000);
    const tgResp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    if (!tgResp.ok) {
      return res.status(502).json({ error: 'Telegram API error' });
    }
    return res.status(200).json({ ok: true, mode: 'text' });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
};
