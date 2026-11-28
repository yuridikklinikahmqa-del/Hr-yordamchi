# HR Yordamchi

Xodimlar uchun HR chat bot veb-sayti (o'zbek va rus tillarida) va Telegram bot.
Ta'til, ish haqi, hujjat topshirish savollariga javob beradi, ariza namunalarini ko'rsatadi.

## Tarkib
- `index.html`, `style.css`, `app.js`: veb-sayt (build kerak emas, oddiy statik sayt)
- `telegram_bot/`: Python (aiogram) Telegram bot

## Saytni ishga tushirish
`index.html` ni brauzerda oching yoki `npm start` (yoki `python -m http.server 8000`).

## GitHub Pages
1. Repozitoriyani GitHub'ga yuklang (branch: `main`).
2. Settings > Pages > Source: **GitHub Actions**.
3. Har push'dan keyin sayt avtomatik e'lon qilinadi.

## Google AI Studio / boshqa vibe-coding vositalari
Fayllarni yuklang yoki `app.js` ichidagi `DEFAULT_DATA` ni o'zgartirib, savol-javoblarni almashtiring.
Saytning o'zida ham "Ma'lumot yuklash" tugmasi orqali JSON/CSV yuklash mumkin.

## Ma'lumotlarni o'zgartirish
`app.js` boshidagi `DEFAULT_DATA`: bo'limlar, savollar, kalit so'zlar (`kw`), ariza namunalari va aloqa.
`[ ]` ichidagi qiymatlar namuna, o'z kompaniyangizga moslang.
