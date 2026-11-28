"""HR Telegram bot: xodimlar uchun tez-tez so'raladigan savollar, ta'til, ish haqi,
hujjat topshirish va ariza namunalari."""
import asyncio
import json
import logging
import os
import re
from datetime import datetime
from pathlib import Path

from aiogram import Bot, Dispatcher, F, Router
from aiogram.filters import Command, CommandStart
from aiogram.types import BufferedInputFile, CallbackQuery, Message
from aiogram.utils.keyboard import InlineKeyboardBuilder

BASE = Path(__file__).parent
DATA = json.loads((BASE / "faq.json").read_text(encoding="utf-8"))
router = Router()


# ---------- Qidiruv ----------
def norm(text: str) -> str:
    text = text.lower()
    for ch in "ʻʼ’‘`´":
        text = text.replace(ch, "'")
    return re.sub(r"[^\w'\s]", " ", text)


def search(text: str):
    """Savolga eng mos javoblarni qaytaradi: [(ball, kategoriya_idx, savol_idx), ...]"""
    n = norm(text)
    words = set(n.split())
    found = []
    for ci, cat in enumerate(DATA["categories"]):
        for ii, item in enumerate(cat["items"]):
            score = sum(2 for k in item["kw"] if norm(k) in n)
            qwords = set(norm(item["q"]).split())
            score += len({w for w in words & qwords if len(w) > 3})
            if score:
                found.append((score, ci, ii))
    found.sort(reverse=True)
    return found[:3]


# ---------- Klaviaturalar ----------
def main_menu():
    b = InlineKeyboardBuilder()
    for i, c in enumerate(DATA["categories"]):
        b.button(text=c["title"], callback_data=f"c:{i}")
    b.button(text="📄 Ariza va hujjat namunalari", callback_data="t")
    b.button(text="☎️ HR bilan bog'lanish", callback_data="hr")
    b.adjust(1)
    return b.as_markup()


def back_button(target="menu", text="⬅️ Bosh menyu"):
    b = InlineKeyboardBuilder()
    b.button(text=text, callback_data=target)
    return b.as_markup()


# ---------- Handlerlar ----------
@router.message(CommandStart())
async def start(m: Message):
    await m.answer(
        "Assalomu alaykum! Men HR yordamchi botman.\n"
        "Ta'til, ish haqi, hujjatlar va arizalar bo'yicha savollarga javob beraman.\n"
        "Menyudan tanlang yoki savolingizni yozing.",
        reply_markup=main_menu(),
    )


@router.message(Command("menu"))
async def menu_cmd(m: Message):
    await m.answer("Bosh menyu:", reply_markup=main_menu())


@router.callback_query(F.data == "menu")
async def menu_cb(c: CallbackQuery):
    await c.message.edit_text("Bosh menyu:", reply_markup=main_menu())
    await c.answer()


@router.callback_query(F.data.startswith("c:"))
async def category(c: CallbackQuery):
    ci = int(c.data.split(":")[1])
    cat = DATA["categories"][ci]
    b = InlineKeyboardBuilder()
    for ii, item in enumerate(cat["items"]):
        b.button(text=item["q"], callback_data=f"q:{ci}:{ii}")
    b.button(text="⬅️ Bosh menyu", callback_data="menu")
    b.adjust(1)
    await c.message.edit_text(f"{cat['title']}\nSavolni tanlang:", reply_markup=b.as_markup())
    await c.answer()


@router.callback_query(F.data.startswith("q:"))
async def answer_cb(c: CallbackQuery):
    _, ci, ii = c.data.split(":")
    cat = DATA["categories"][int(ci)]
    item = cat["items"][int(ii)]
    await c.message.edit_text(
        f"❓ {item['q']}\n\n{item['a']}",
        reply_markup=back_button(f"c:{ci}", "⬅️ Orqaga"),
    )
    await c.answer()


@router.callback_query(F.data == "t")
async def templates(c: CallbackQuery):
    b = InlineKeyboardBuilder()
    for t in DATA["templates"]:
        b.button(text=t["title"], callback_data=f"t:{t['id']}")
    b.button(text="⬅️ Bosh menyu", callback_data="menu")
    b.adjust(1)
    await c.message.edit_text("Kerakli ariza/hujjat namunasini tanlang:", reply_markup=b.as_markup())
    await c.answer()


@router.callback_query(F.data.startswith("t:"))
async def send_template(c: CallbackQuery):
    tid = c.data.split(":", 1)[1]
    t = next((x for x in DATA["templates"] if x["id"] == tid), None)
    if not t:
        await c.answer("Topilmadi", show_alert=True)
        return
    file = BufferedInputFile(t["text"].encode("utf-8"), filename=f"{tid}.txt")
    await c.message.answer_document(file, caption=f"{t['title']}\n{t.get('note', '')}")
    await c.answer()


@router.callback_query(F.data == "hr")
async def contacts(c: CallbackQuery):
    await c.message.edit_text(DATA["contacts"], reply_markup=back_button())
    await c.answer()


@router.message(F.text)
async def free_text(m: Message, bot: Bot):
    results = search(m.text)
    if results and results[0][0] >= 2:
        _, ci, ii = results[0]
        item = DATA["categories"][ci]["items"][ii]
        await m.answer(f"❓ {item['q']}\n\n{item['a']}", reply_markup=back_button())
        return
    if results:
        b = InlineKeyboardBuilder()
        for _, ci, ii in results:
            b.button(text=DATA["categories"][ci]["items"][ii]["q"], callback_data=f"q:{ci}:{ii}")
        b.button(text="⬅️ Bosh menyu", callback_data="menu")
        b.adjust(1)
        await m.answer("Aynan shuni so'rayapsizmi?", reply_markup=b.as_markup())
        return

    # Javob topilmadi: log va (ixtiyoriy) HR xodimiga yuborish
    user = m.from_user
    line = f"{datetime.now():%Y-%m-%d %H:%M} | {user.id} | @{user.username} | {m.text}\n"
    with open(BASE / "unanswered.log", "a", encoding="utf-8") as f:
        f.write(line)
    hr_chat = os.getenv("HR_CHAT_ID")
    if hr_chat:
        try:
            await bot.send_message(
                int(hr_chat),
                f"Botga javob topilmagan savol:\n{m.text}\n\nKimdan: {user.full_name} (@{user.username}, id {user.id})",
            )
        except Exception:
            logging.exception("HR ga yuborib bo'lmadi")
    await m.answer(
        "Bu savolga tayyor javob topolmadim. Savolingizni HR xodimiga yubordim, tez orada javob berishadi.",
        reply_markup=main_menu(),
    )


async def main():
    from dotenv import load_dotenv

    load_dotenv()
    token = os.getenv("BOT_TOKEN")
    if not token:
        raise SystemExit(".env faylida BOT_TOKEN ko'rsatilmagan")
    logging.basicConfig(level=logging.INFO)
    bot = Bot(token)
    dp = Dispatcher()
    dp.include_router(router)
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
