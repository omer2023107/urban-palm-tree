# اختبار الانضمام — وحدة الظل السيبرانية

حزمة مستقلة لاختبار قياس المستوى (30 سؤالاً) مع تصدير PDF وإرسال مباشر إلى بوت تليجرام.

## إعداد الإرسال التلقائي إلى بوت تليجرام على Vercel
1. ارفع الملفات (`index.html`, `api/submit-exam.js`, `README.md`) إلى مستودع GitHub مستقل واربطه بـ Vercel.
2. من لوحة Vercel ← `Settings` ← `Environment Variables` أضف:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
3. اضغط `Redeploy` وسيبدأ استقبال الإجابات تلقائياً في البوت.
