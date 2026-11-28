/* ---------- Standart ma'lumotlar (namuna). Kompaniya qiymatlari [ ] ichida ---------- */
const DEFAULT_DATA = {
  contacts: {
    uz: "HR bo'limi\nTelefon: [+998 XX XXX XX XX]\nEmail: [hr@kompaniya.uz]\nManzil: [bino, xona]\nIsh vaqti: dushanba-juma, 9:00-18:00",
    ru: "Отдел кадров\nТелефон: [+998 XX XXX XX XX]\nEmail: [hr@kompaniya.uz]\nАдрес: [здание, кабинет]\nВремя работы: пн-пт, 9:00-18:00"
  },
  categories: [
    { t:{uz:"Ta'til", ru:"Отпуск"}, items:[
      { q:{uz:"Yillik mehnat ta'tili necha kun?", ru:"Сколько дней ежегодного отпуска?"},
        a:{uz:"Yillik asosiy ta'til muddati Mehnat kodeksi va ichki qoidalar bilan belgilanadi. Namuna: [21] kalendar kun. Staj va zararli sharoit uchun qo'shimcha ta'til alohida hisoblanadi.",
           ru:"Продолжительность ежегодного основного отпуска определяется Трудовым кодексом и внутренними правилами. Пример: [21] календарный день. Дополнительные дни за стаж и вредные условия считаются отдельно."},
        kw:["ta'til necha","necha kun ta'til","yillik ta'til","ta'til muddati","сколько дней отпуск","ежегодный отпуск","длительность отпуска","продолжительность отпуска"] },
      { q:{uz:"Ta'tilga qanday chiqaman?", ru:"Как оформить отпуск?"},
        a:{uz:"1. Ta'til arizasini yozing.\n2. Bevosita rahbaringizga imzolating.\n3. Ta'til boshlanishidan kamida [14] kun oldin HR bo'limiga topshiring.\n4. HR buyruq chiqaradi va sizni xabardor qiladi.",
           ru:"1. Напишите заявление на отпуск.\n2. Подпишите его у непосредственного руководителя.\n3. Сдайте в отдел кадров минимум за [14] дней до начала отпуска.\n4. HR оформит приказ и уведомит вас."},
        kw:["ta'tilga chiq","ta'til so'ra","ta'til olish","ta'til ariza","ta'tilga ket","уйти в отпуск","оформить отпуск","заявление на отпуск","взять отпуск","отпуск оформ"], tpl:"leave" },
      { q:{uz:"Ta'til pulim qachon to'lanadi?", ru:"Когда выплачиваются отпускные?"},
        a:{uz:"Ta'til puli ta'til boshlanishidan [3] ish kuni oldin to'lanadi. Summa so'nggi 12 oylik o'rtacha ish haqiga qarab hisoblanadi.",
           ru:"Отпускные выплачиваются за [3] рабочих дня до начала отпуска. Сумма рассчитывается исходя из среднего заработка за последние 12 месяцев."},
        kw:["ta'til puli","ta'til haqi","ta'til pul","отпускн","деньги за отпуск"] },
      { q:{uz:"Ish haqi saqlanmaydigan ta'til olsam bo'ladimi?", ru:"Можно ли взять отпуск без сохранения зарплаты?"},
        a:{uz:"Ha, shaxsiy sabablarga ko'ra ish haqi saqlanmaydigan ta'til berilishi mumkin. Muddat rahbar bilan kelishiladi, ariza HR bo'limiga topshiriladi.",
           ru:"Да, по личным обстоятельствам можно взять отпуск без сохранения заработной платы. Срок согласуется с руководителем, заявление сдаётся в отдел кадров."},
        kw:["haq to'lanmaydigan","saqlanmaydigan","o'z hisobidan","pulsiz ta'til","без сохранения","за свой счет","за свой счёт","безоплатный отпуск"], tpl:"unpaid" }
    ]},
    { t:{uz:"Ish haqi", ru:"Зарплата"}, items:[
      { q:{uz:"Ish haqi qachon to'lanadi?", ru:"Когда выплачивается зарплата?"},
        a:{uz:"Ish haqi oyiga ikki marta to'lanadi: avans har oyning [15]-sanasigacha, qolgan qismi keyingi oyning [5]-sanasigacha. Sana dam olish kuniga to'g'ri kelsa, undan oldingi ish kunida to'lanadi.",
           ru:"Зарплата выплачивается два раза в месяц: аванс до [15] числа, остальная часть до [5] числа следующего месяца. Если дата выпадает на выходной, выплата производится в предыдущий рабочий день."},
        kw:["ish haqi qachon","oylik qachon","maosh qachon","avans","oylik tushadi","когда зарплат","когда выплач","дата выплаты","аванс","когда придет зарплата","когда придёт зарплата"] },
      { q:{uz:"Ish joyidan ma'lumotnomani qanday olaman?", ru:"Как получить справку с места работы?"},
        a:{uz:"Ma'lumotnoma uchun ariza yozib, HR bo'limiga bering. Tayyorlash muddati: [3] ish kuni. Ariza ichida ma'lumotnoma qayerga kerakligini ko'rsating.",
           ru:"Напишите заявление и передайте в отдел кадров. Срок подготовки справки: [3] рабочих дня. В заявлении укажите, куда нужна справка."},
        kw:["ma'lumotnoma","spravka","bankka","ish joyidan","справк","для банка","с места работы"], tpl:"cert" },
      { q:{uz:"Ish haqimdan nima ushlanadi?", ru:"Что удерживается из моей зарплаты?"},
        a:{uz:"Qonunchilikka ko'ra daromad solig'i va majburiy ajratmalar ushlanadi. Aliment, kredit va boshqa ushlanmalar bo'lsa, ular ham hisobga olinadi. Batafsil hisob-kitobni buxgalteriyadan so'rang.",
           ru:"По закону удерживаются подоходный налог и обязательные отчисления. Если есть алименты, кредиты и другие удержания, они тоже учитываются. Подробный расчёт можно запросить в бухгалтерии."},
        kw:["ushlanadi","soliq","ushlanma","nima uchun kam","удерж","налог","почему меньше","вычет"] },
      { q:{uz:"Hisob varaqasini (rasshifrovka) qayerdan olaman?", ru:"Где получить расчётный листок?"},
        a:{uz:"Hisob varaqasini buxgalteriyadan so'rang: [buxgalteriya email/telefon]. Odatda so'rov kuni yoki ertasiga beriladi.",
           ru:"Расчётный листок запрашивается в бухгалтерии: [email/телефон бухгалтерии]. Обычно выдаётся в день запроса или на следующий день."},
        kw:["hisob varaq","rasshifrovka","oylik tarkibi","varaqa","расчетный листок","расчётный листок","расшифровка"] }
    ]},
    { t:{uz:"Hujjat topshirish", ru:"Приём документов"}, items:[
      { q:{uz:"Ishga qabul qilish uchun qanday hujjatlar kerak?", ru:"Какие документы нужны для приёма на работу?"},
        a:{uz:"Odatda quyidagilar talab qilinadi:\n• Pasport yoki ID karta nusxasi\n• JSHSHIR (PINFL)\n• Diplom va ta'lim hujjatlari nusxasi\n• Mehnat daftarchasi yoki mehnat faoliyati ma'lumoti\n• 3x4 rasm, [2] dona\n• Harbiy hujjat (erkaklar uchun)\n• Tibbiy ko'rik ma'lumotnomasi (lavozimga qarab)",
           ru:"Обычно требуются:\n• Копия паспорта или ID-карты\n• ПИНФЛ\n• Копии диплома и документов об образовании\n• Трудовая книжка или сведения о трудовой деятельности\n• Фото 3x4, [2] шт.\n• Военный билет (для мужчин)\n• Медицинская справка (в зависимости от должности)"},
        kw:["ishga qabul","qanday hujjat","hujjatlar ro'yxati","ishga kirish","hujjat kerak","какие документы","документы для приема","документы для приёма","принять на работу","устроиться"] },
      { q:{uz:"Hujjatlarni qayerga va qachon topshiraman?", ru:"Куда и когда сдавать документы?"},
        a:{uz:"Hujjatlar HR bo'limiga topshiriladi: [manzil, xona raqami]. Qabul vaqti: dushanba-juma, [9:00-17:00]. Elektron yuborish: [hr@kompaniya.uz].",
           ru:"Документы сдаются в отдел кадров: [адрес, номер кабинета]. Приём: пн-пт, [9:00-17:00]. Электронная отправка: [hr@kompaniya.uz]."},
        kw:["qayerga topshir","hujjat topshir","hr bo'limi qayerda","qabul vaqti","куда сдать","куда сдавать","где отдел кадров","куда подать"] },
      { q:{uz:"Shaxsiy ma'lumotlarim o'zgarsa nima qilaman?", ru:"Что делать, если изменились личные данные?"},
        a:{uz:"Ism, manzil yoki telefon o'zgargan bo'lsa, HR bo'limiga ariza va tasdiqlovchi hujjat nusxasini (pasport, nikoh guvohnomasi va h.k.) topshiring. Muddat: o'zgarishdan keyin [5] ish kuni ichida.",
           ru:"Если изменились фамилия, адрес или телефон, сдайте в отдел кадров заявление и копию подтверждающего документа (паспорт, свидетельство о браке и т.д.). Срок: в течение [5] рабочих дней после изменения."},
        kw:["familiya o'zgar","manzil o'zgar","telefon o'zgar","pasport almashtir","ma'lumot o'zgar","nikoh","смена фамилии","изменились данные","сменил паспорт","поменял адрес"] }
    ]},
    { t:{uz:"Ish tartibi", ru:"Режим работы"}, items:[
      { q:{uz:"Ish vaqti qanday?", ru:"Какой график работы?"},
        a:{uz:"Dushanba-juma, 9:00-18:00, tushlik 13:00-14:00. Shanba, yakshanba va bayram kunlari dam olish kunlari.",
           ru:"Понедельник-пятница, 9:00-18:00, обед 13:00-14:00. Суббота, воскресенье и праздничные дни выходные."},
        kw:["ish vaqti","ish soati","ish tartibi","tushlik","ish jadvali","график работы","рабочее время","режим работы","обед","во сколько работа"] },
      { q:{uz:"Kasal bo'lib qolsam nima qilaman?", ru:"Что делать, если я заболел?"},
        a:{uz:"Shu kuni rahbaringiz va HR ga xabar bering. Tuzalgach, kasallik varaqasini yoki shifokor ma'lumotnomasini HR ga topshiring. To'lov qonunchilik bo'yicha amalga oshiriladi.",
           ru:"В тот же день сообщите руководителю и в отдел кадров. После выздоровления сдайте больничный лист или справку от врача в отдел кадров. Выплата производится по закону."},
        kw:["kasal","kasallik","betob","bolnichniy","shifokor","заболел","больничный","болезн","болею"] },
      { q:{uz:"Ishdan qanday bo'shayman?", ru:"Как уволиться?"},
        a:{uz:"O'z xohishingiz bilan bo'shash uchun ariza yozing va [14] kun oldin ogohlantiring. HR buyruq chiqaradi, hisob-kitob oxirgi ish kunida to'lanadi. Mulkni topshirish varaqasini to'ldirishni unutmang.",
           ru:"Для увольнения по собственному желанию напишите заявление и предупредите за [14] дней. HR оформит приказ, расчёт выплачивается в последний рабочий день. Не забудьте оформить обходной лист."},
        kw:["ishdan bo'sh","bo'shash","ishdan ket","bo'shab ket","уволь","увольнение","уволиться","по собственному"], tpl:"resign" }
    ]}
  ],
  templates: [
    { id:"leave", t:{uz:"Ta'til arizasi", ru:"Заявление на отпуск"},
      text:{uz:"[Kompaniya nomi] rahbari\n[F.I.Sh.]ga\n[Lavozim, bo'lim] [F.I.Sh.]dan\n\nARIZA\n\nMeni [YYYY] yil uchun yillik mehnat ta'tilidan [DD.MM.YYYY] dan [DD.MM.YYYY] gacha, jami [__] kalendar kun muddatga chiqarishingizni so'rayman.\n\nSana: [DD.MM.YYYY]\nImzo: ____________",
            ru:"Руководителю [название компании]\n[Ф.И.О.]\nот [должность, отдел] [Ф.И.О.]\n\nЗАЯВЛЕНИЕ\n\nПрошу предоставить мне ежегодный оплачиваемый отпуск за [ГГГГ] год с [ДД.ММ.ГГГГ] по [ДД.ММ.ГГГГ], всего [__] календарных дней.\n\nДата: [ДД.ММ.ГГГГ]\nПодпись: ____________"} },
    { id:"unpaid", t:{uz:"Ish haqi saqlanmaydigan ta'til arizasi", ru:"Заявление на отпуск без сохранения зарплаты"},
      text:{uz:"[Kompaniya nomi] rahbari\n[F.I.Sh.]ga\n[Lavozim, bo'lim] [F.I.Sh.]dan\n\nARIZA\n\nOilaviy/shaxsiy sabablarga ko'ra [sabab] meni [DD.MM.YYYY] dan [DD.MM.YYYY] gacha ish haqi saqlanmagan holda ta'tilga chiqarishingizni so'rayman.\n\nSana: [DD.MM.YYYY]\nImzo: ____________",
            ru:"Руководителю [название компании]\n[Ф.И.О.]\nот [должность, отдел] [Ф.И.О.]\n\nЗАЯВЛЕНИЕ\n\nПо семейным/личным обстоятельствам [причина] прошу предоставить мне отпуск без сохранения заработной платы с [ДД.ММ.ГГГГ] по [ДД.ММ.ГГГГ].\n\nДата: [ДД.ММ.ГГГГ]\nПодпись: ____________"} },
    { id:"cert", t:{uz:"Ish joyidan ma'lumotnoma arizasi", ru:"Заявление на справку с места работы"},
      text:{uz:"[Kompaniya nomi] rahbari\n[F.I.Sh.]ga\n[Lavozim, bo'lim] [F.I.Sh.]dan\n\nARIZA\n\nMenga [bank/elchixona/boshqa tashkilot] uchun ish joyidan va ish haqi miqdori to'g'risida ma'lumotnoma berishingizni so'rayman.\n\nSana: [DD.MM.YYYY]\nImzo: ____________",
            ru:"Руководителю [название компании]\n[Ф.И.О.]\nот [должность, отдел] [Ф.И.О.]\n\nЗАЯВЛЕНИЕ\n\nПрошу выдать мне справку с места работы и о размере заработной платы для предоставления в [банк/посольство/другая организация].\n\nДата: [ДД.ММ.ГГГГ]\nПодпись: ____________"} },
    { id:"resign", t:{uz:"Ishdan bo'shash arizasi", ru:"Заявление об увольнении"},
      text:{uz:"[Kompaniya nomi] rahbari\n[F.I.Sh.]ga\n[Lavozim, bo'lim] [F.I.Sh.]dan\n\nARIZA\n\nMeni o'z xohishimga ko'ra [DD.MM.YYYY] dan boshlab egallab turgan lavozimimdan ozod qilishingizni so'rayman.\n\nSana: [DD.MM.YYYY]\nImzo: ____________",
            ru:"Руководителю [название компании]\n[Ф.И.О.]\nот [должность, отдел] [Ф.И.О.]\n\nЗАЯВЛЕНИЕ\n\nПрошу уволить меня по собственному желанию с [ДД.ММ.ГГГГ] с занимаемой должности.\n\nДата: [ДД.ММ.ГГГГ]\nПодпись: ____________"} }
  ]
};

/* ---------- Interfeys matnlari ---------- */
const I18N = {
  uz:{ welcome:"Xush kelibsiz", lead:"Ta'til, ish haqi, hujjatlar va arizalar bo'yicha savollaringizga javob beraman.",
    addPhoto:"Rasm qo'shish", changePhoto:"Rasmni almashtirish", photoHint:"Ixtiyoriy. Rasm faqat shu qurilmada saqlanadi.",
    first:"Ism", last:"Familiya", enter:"Kirish", errName:"Ism va familiyani kiriting.", errImg:"Rasm o'qilmadi. Boshqa rasm tanlang.",
    role:"Kadrlar yordamchisi", upload:"Ma'lumot yuklash", logout:"Chiqish", send:"Yuborish",
    placeholder:"Savolingizni yozing...", topics:"Mavzular", tplTitle:"Ariza namunalari", contact:"HR bilan aloqa",
    hello:"Assalomu alaykum, {n}! Men HR yordamchiman. Mavzuni tanlang yoki savolingizni yozing.",
    pick:"Savolni tanlang:", pickTpl:"Namunani tanlang:", guess:"Aynan shuni so'rayapsizmi?",
    none:"Bu savolga tayyor javob topolmadim. HR bo'limiga murojaat qiling:", thanks:"Marhamat! Yana savol bo'lsa, yozing.",
    greet:"Assalomu alaykum! Qanday yordam bera olaman?", showTpl:"Ariza namunasini ko'rsatish", copy:"Nusxalash", copied:"Nusxalandi", selected:"Matn belgilandi",
    uploadTitle:"Ma'lumot yuklash", uploadLead:"O'z savol-javoblaringizni JSON yoki CSV fayl ko'rinishida yuklang. Bot shu ma'lumotlardan javob beradi.",
    chooseFile:"Fayl tanlash", replace:"Hammasini almashtirish", add:"Mavjudiga qo'shish", format:"Fayl formati",
    formatHelp:"JSON: categories ro'yxati, har birida t, items (q, a, kw). CSV ustunlari: category_uz, category_ru, question_uz, question_ru, answer_uz, answer_ru, keywords (| bilan ajrating).",
    close:"Yopish", reset:"Standart ma'lumotga qaytish", loaded:"Yuklandi: {c} bo'lim, {i} savol.", bad:"Fayl formati noto'g'ri. Namunaga qarang.",
    stat:"Bazada {i} ta savol, {t} ta namuna.", resetDone:"Standart ma'lumotlar tiklandi." },
  ru:{ welcome:"Добро пожаловать", lead:"Отвечу на вопросы об отпуске, зарплате, документах и заявлениях.",
    addPhoto:"Добавить фото", changePhoto:"Сменить фото", photoHint:"Необязательно. Фото хранится только на этом устройстве.",
    first:"Имя", last:"Фамилия", enter:"Войти", errName:"Введите имя и фамилию.", errImg:"Не удалось прочитать фото. Выберите другое.",
    role:"Помощник отдела кадров", upload:"Загрузить данные", logout:"Выйти", send:"Отправить",
    placeholder:"Напишите вопрос...", topics:"Темы", tplTitle:"Образцы заявлений", contact:"Связь с HR",
    hello:"Здравствуйте, {n}! Я помощник отдела кадров. Выберите тему или напишите вопрос.",
    pick:"Выберите вопрос:", pickTpl:"Выберите образец:", guess:"Вы это имели в виду?",
    none:"Готового ответа на этот вопрос нет. Обратитесь в отдел кадров:", thanks:"Пожалуйста! Если появятся вопросы, пишите.",
    greet:"Здравствуйте! Чем могу помочь?", showTpl:"Показать образец заявления", copy:"Копировать", copied:"Скопировано", selected:"Текст выделен",
    uploadTitle:"Загрузка данных", uploadLead:"Загрузите свои вопросы и ответы файлом JSON или CSV. Бот будет отвечать по этим данным.",
    chooseFile:"Выбрать файл", replace:"Заменить всё", add:"Добавить к существующим", format:"Формат файла",
    formatHelp:"JSON: список categories, в каждой t, items (q, a, kw). Столбцы CSV: category_uz, category_ru, question_uz, question_ru, answer_uz, answer_ru, keywords (через |).",
    close:"Закрыть", reset:"Вернуть стандартные данные", loaded:"Загружено: разделов {c}, вопросов {i}.", bad:"Неверный формат файла. Смотрите образец.",
    stat:"В базе вопросов: {i}, образцов: {t}.", resetDone:"Стандартные данные восстановлены." }
};

/* ---------- Yordamchi funksiyalar ---------- */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
let lang = 'uz', user = null, DATA = JSON.parse(JSON.stringify(DEFAULT_DATA)), photo = '';
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} },
  del(k){ try { localStorage.removeItem(k); } catch(e){} }
};
const t = (k, v) => { let s = (I18N[lang][k] ?? I18N.uz[k] ?? k); if (v) for (const x in v) s = s.replace('{'+x+'}', v[x]); return s; };
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.uz || o.ru || ''));
function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(text, cls, fn){ const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }

function applyI18n(){
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(n => { n.textContent = t(n.dataset.i); });
  $$('[data-ph]').forEach(n => { n.placeholder = t(n.dataset.ph); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#pickPhoto').textContent = photo ? t('changePhoto') : t('addPhoto');
  $('#pickData').textContent = t('chooseFile');
  renderSide(); renderChips();
}
function setLang(l){ lang = l; store.set('hr_lang', l); applyI18n(); }

/* ---------- Avatar va rasm ---------- */
function paintAva(node, u, size){
  node.textContent = ''; node.style.backgroundImage = '';
  if (u && u.photo){ node.style.backgroundImage = 'url(' + u.photo + ')'; }
  else { const a = (u && u.first ? u.first[0] : '') + (u && u.last ? u.last[0] : ''); node.textContent = (a || '?').toUpperCase(); }
}
function readPhoto(file){
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = () => rej();
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => rej();
      img.onload = () => {
        const s = 256, c = document.createElement('canvas'); c.width = c.height = s;
        const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2;
        c.getContext('2d').drawImage(img, sx, sy, m, m, 0, 0, s, s);
        res(c.toDataURL('image/jpeg', .85));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

/* ---------- Qidiruv ---------- */
function norm(s){
  return String(s || '').toLowerCase().replace(/[ʻʼ’‘`´ʹ]/g, "'").replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function search(text){
  const n = norm(text), words = n.split(' ').filter(w => w.length > 3), out = [];
  DATA.categories.forEach((c, ci) => c.items.forEach((it, ii) => {
    let s = 0;
    (it.kw || []).forEach(k => { const nk = norm(k); if (nk && n.includes(nk)) s += 3; });
    const qw = norm((it.q.uz || '') + ' ' + (it.q.ru || '')).split(' ').filter(w => w.length > 3).map(w => w.slice(0, 5));
    words.forEach(w => { if (qw.includes(w.slice(0, 5))) s += 1; });
    if (s) out.push({ s, ci, ii });
  }));
  out.sort((a, b) => b.s - a.s);
  return out.slice(0, 3);
}

/* ---------- Chat ---------- */
const msgs = () => $('#msgs');
function botAva(){
  const d = el('div', 'bot-ava');
  d.innerHTML = '<svg width="20" height="20" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 1 29 15 15 29 1 15Z" fill="#fff"/><path d="M15 8 22 15 15 22 8 15Z" fill="#F2B705"/></svg>';
  return d;
}
function addRow(kind, node){
  const row = el('div', 'row ' + kind);
  if (kind === 'bot') row.appendChild(botAva());
  const b = el('div', 'bubble'); b.appendChild(node); row.appendChild(b);
  msgs().appendChild(row); msgs().scrollTop = msgs().scrollHeight; return row;
}
function say(build){
  const dots = el('div', 'dots'); dots.append(el('span'), el('span'), el('span'));
  const typing = addRow('bot', dots);
  setTimeout(() => { typing.remove(); addRow('bot', build()); }, 420);
}
function userSays(text){ addRow('user', document.createTextNode(text)); }

function copyText(text, source, b){
  const done = k => { const old = b.textContent; b.textContent = t(k); setTimeout(() => { b.textContent = t('copy'); }, 1600); };
  const fallback = () => {
    const r = document.createRange(); r.selectNodeContents(source);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r); done('selected');
  };
  try { navigator.clipboard.writeText(text).then(() => done('copied'), fallback); } catch(e){ fallback(); }
}
function tplNode(tp){
  const f = document.createDocumentFragment();
  f.append(el('div', 'a-q', L(tp.t)));
  const box = el('div', 'tpl', L(tp.text)); f.append(box);
  const c = btn(t('copy'), 'btn ghost sm', () => copyText(L(tp.text), box, c)); c.style.marginTop = '10px';
  f.append(c); return f;
}
function answerNode(ci, ii){
  const it = DATA.categories[ci].items[ii], f = document.createDocumentFragment();
  f.append(el('div', 'a-q', L(it.q)), el('div', 'a-t', L(it.a)));
  if (it.tpl){
    const tp = DATA.templates.find(x => x.id === it.tpl);
    if (tp){ const o = btn(t('showTpl'), 'btn ghost sm', () => { userSays(L(tp.t)); say(() => tplNode(tp)); }); o.style.marginTop = '12px'; f.append(o); }
  }
  return f;
}
function optionsNode(title, list){
  const f = document.createDocumentFragment(); f.append(el('div', 'a-t', title));
  const w = el('div', 'opts'); list.forEach(o => w.append(btn(o.label, 'opt', o.fn))); f.append(w); return f;
}
function askQuestion(ci, ii){ userSays(L(DATA.categories[ci].items[ii].q)); say(() => answerNode(ci, ii)); }
function openCategory(ci){
  const c = DATA.categories[ci]; userSays(L(c.t));
  say(() => optionsNode(t('pick'), c.items.map((it, ii) => ({ label: L(it.q), fn: () => askQuestion(ci, ii) }))));
}
function openTemplates(){
  userSays(t('tplTitle'));
  say(() => optionsNode(t('pickTpl'), DATA.templates.map(tp => ({ label: L(tp.t), fn: () => { userSays(L(tp.t)); say(() => tplNode(tp)); } }))));
}
function openContacts(){ userSays(t('contact')); say(() => { const d = el('div', 'a-t', L(DATA.contacts)); return d; }); }

function respond(text){
  const n = norm(text);
  if (/^(salom|assalom|hayrli|привет|здравствуй|добрый)/.test(n)) return document.createTextNode(t('greet'));
  if (/(rahmat|спасибо|благодар)/.test(n)) return document.createTextNode(t('thanks'));
  const r = search(text);
  if (r.length && r[0].s >= 3) return answerNode(r[0].ci, r[0].ii);
  if (r.length) return optionsNode(t('guess'), r.map(x => ({ label: L(DATA.categories[x.ci].items[x.ii].q), fn: () => askQuestion(x.ci, x.ii) })));
  const f = document.createDocumentFragment();
  f.append(el('div', 'a-t', t('none') + '\n\n' + L(DATA.contacts))); return f;
}

/* ---------- Yon panel va tezkor tugmalar ---------- */
function renderSide(){
  const s = $('#side'); if (!s) return; s.textContent = '';
  s.append(el('h2', '', t('topics')));
  const add = (label, fn) => { const b = el('button', 'topic'); b.type = 'button'; b.append(el('i'), el('span', '', label)); b.addEventListener('click', fn); s.append(b); };
  DATA.categories.forEach((c, ci) => add(L(c.t), () => openCategory(ci)));
  add(t('tplTitle'), openTemplates);
  add(t('contact'), openContacts);
  const st = el('div', 'stat');
  const n = DATA.categories.reduce((a, c) => a + c.items.length, 0);
  st.append(el('span', '', t('stat', { i: n, t: DATA.templates.length })));
  st.append(btn(t('upload'), 'btn ghost sm', openModal));
  s.append(st);
}
function renderChips(){
  const c = $('#chips'); if (!c) return; c.textContent = '';
  const pool = [];
  DATA.categories.forEach((cat, ci) => cat.items.slice(0, 2).forEach((it, ii) => pool.push({ ci, ii, q: L(it.q) })));
  pool.slice(0, 6).forEach(p => c.append(btn(p.q, '', () => askQuestion(p.ci, p.ii))));
}

/* ---------- Kirish / chiqish ---------- */
function showApp(){
  $('#login').hidden = true; $('#app').hidden = false;
  paintAva($('#meAva'), user); $('#meName').textContent = user.first + ' ' + user.last;
  msgs().textContent = '';
  applyI18n();
  say(() => document.createTextNode(t('hello', { n: user.first })));
  $('#q').focus();
}
function showLogin(){
  $('#app').hidden = true; $('#login').hidden = false;
  $('#first').value = user ? user.first : ''; $('#last').value = user ? user.last : '';
  photo = user ? user.photo || '' : ''; paintAva($('#loginAva'), { first: $('#first').value, last: $('#last').value, photo });
  applyI18n();
}
$('#pickPhoto').addEventListener('click', () => $('#photoFile').click());
$('#photoFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { photo = await readPhoto(f); $('#loginErr').textContent = ''; }
  catch(x){ $('#loginErr').textContent = t('errImg'); return; }
  paintAva($('#loginAva'), { first: $('#first').value, last: $('#last').value, photo });
  $('#pickPhoto').textContent = t('changePhoto');
});
['#first', '#last'].forEach(s => $(s).addEventListener('input', () => {
  if (!photo) paintAva($('#loginAva'), { first: $('#first').value.trim(), last: $('#last').value.trim() });
}));
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const first = $('#first').value.trim(), last = $('#last').value.trim();
  if (!first || !last){ $('#loginErr').textContent = t('errName'); return; }
  $('#loginErr').textContent = '';
  user = { first, last, photo };
  store.set('hr_user', JSON.stringify(user));
  showApp();
});
$('#logout').addEventListener('click', () => { store.del('hr_user'); showLogin(); });
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#composer').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#q').value.trim(); if (!v) return;
  $('#q').value = ''; userSays(v); say(() => respond(v));
});

/* ---------- Ma'lumot yuklash ---------- */
const SAMPLE = JSON.stringify({
  contacts: { uz: "HR: +998 XX XXX XX XX", ru: "HR: +998 XX XXX XX XX" },
  categories: [{ t: { uz: "Ta'til", ru: "Отпуск" }, items: [{
    q: { uz: "Ta'til necha kun?", ru: "Сколько дней отпуска?" },
    a: { uz: "21 kalendar kun.", ru: "21 календарный день." },
    kw: ["ta'til necha", "сколько дней отпуск"] }] }],
  templates: [{ id: "leave", t: { uz: "Ta'til arizasi", ru: "Заявление на отпуск" }, text: { uz: "ARIZA ...", ru: "ЗАЯВЛЕНИЕ ..." } }]
}, null, 2);
const tr = v => typeof v === 'string' ? { uz: v, ru: v } : (v && typeof v === 'object' ? v : { uz: '', ru: '' });
function normalize(o){
  if (!o || !Array.isArray(o.categories)) throw new Error('bad');
  const kws = k => Array.isArray(k) ? k.map(String) : String(k || '').split(/[|,]/).map(x => x.trim()).filter(Boolean);
  return {
    contacts: tr(o.contacts || DATA.contacts),
    categories: o.categories.map(c => ({ t: tr(c.t || c.title), items: (c.items || []).map(i => ({ q: tr(i.q), a: tr(i.a), kw: kws(i.kw), tpl: i.tpl || '' })) })),
    templates: (o.templates || []).map(x => ({ id: String(x.id), t: tr(x.t || x.title), text: tr(x.text) }))
  };
}
function parseCSV(text){
  const first = text.split(/\r?\n/)[0], d = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++){
    const ch = text[i];
    if (q){ if (ch === '"'){ if (text[i + 1] === '"'){ cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === d){ row.push(cur); cur = ''; }
    else if (ch === '\n'){ row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (ch !== '\r') cur += ch;
  }
  if (cur || row.length){ row.push(cur); rows.push(row); }
  const head = rows.shift().map(h => h.trim().toLowerCase().replace(/^﻿/, ''));
  const col = n => head.indexOf(n);
  const cats = [];
  rows.filter(r => r.some(x => x.trim())).forEach(r => {
    const g = n => (col(n) >= 0 ? (r[col(n)] || '').trim() : '');
    const cu = g('category_uz') || g('category_ru') || 'Boshqa', cr = g('category_ru') || cu;
    let c = cats.find(x => x.t.uz === cu);
    if (!c){ c = { t: { uz: cu, ru: cr }, items: [] }; cats.push(c); }
    c.items.push({ q: { uz: g('question_uz'), ru: g('question_ru') || g('question_uz') }, a: { uz: g('answer_uz'), ru: g('answer_ru') || g('answer_uz') }, kw: g('keywords') });
  });
  return { categories: cats };
}
function applyData(nd, mode){
  if (mode === 'add'){
    nd.categories.forEach(c => {
      const ex = DATA.categories.find(x => x.t.uz === c.t.uz);
      if (ex) ex.items.push(...c.items); else DATA.categories.push(c);
    });
    nd.templates.forEach(x => { if (!DATA.templates.find(y => y.id === x.id)) DATA.templates.push(x); });
  } else {
    DATA = { contacts: nd.contacts.uz || nd.contacts.ru ? nd.contacts : DATA.contacts, categories: nd.categories,
             templates: nd.templates.length ? nd.templates : DATA.templates };
  }
  store.set('hr_data', JSON.stringify(DATA));
  renderSide(); renderChips();
}
function openModal(){ $('#upMsg').textContent = ''; $('#upErr').textContent = ''; $('#sample').textContent = SAMPLE; $('#modal').hidden = false; $('#closeUpload').focus(); }
function closeModal(){ $('#modal').hidden = true; }
$('#openUpload').addEventListener('click', openModal);
$('#closeUpload').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
$('#pickData').addEventListener('click', () => $('#dataFile').click());
$('#copySample').addEventListener('click', () => copyText(SAMPLE, $('#sample'), $('#copySample')));
$('#dataFile').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const raw = String(fr.result).replace(/^﻿/, '');
      const obj = /\.csv$/i.test(f.name) ? parseCSV(raw) : JSON.parse(raw);
      const nd = normalize(obj);
      applyData(nd, document.querySelector('input[name=mode]:checked').value);
      $('#upErr').textContent = '';
      $('#upMsg').textContent = t('loaded', { c: nd.categories.length, i: nd.categories.reduce((a, c) => a + c.items.length, 0) });
    } catch(x){ $('#upMsg').textContent = ''; $('#upErr').textContent = t('bad'); }
    e.target.value = '';
  };
  fr.readAsText(f);
});
$('#resetData').addEventListener('click', () => {
  DATA = JSON.parse(JSON.stringify(DEFAULT_DATA)); store.del('hr_data'); renderSide(); renderChips();
  $('#upErr').textContent = ''; $('#upMsg').textContent = t('resetDone');
});

/* ---------- Boshlash ---------- */
(function init(){
  const l = store.get('hr_lang'); if (l === 'uz' || l === 'ru') lang = l;
  try { const d = store.get('hr_data'); if (d) DATA = normalize(JSON.parse(d)); } catch(e){}
  try { const u = store.get('hr_user'); if (u) user = JSON.parse(u); } catch(e){ user = null; }
  if (user && user.first && user.last){ photo = user.photo || ''; showApp(); } else { user = null; applyI18n(); }
})();
