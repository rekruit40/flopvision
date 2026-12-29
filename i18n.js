/* FlopVision site — language (en/ru/zh) + theme switching, no dependencies.
   Elements carry data-i18n="key"; this fills textContent from the dict below
   (falling back to English). Language and theme are remembered in
   localStorage; language defaults to the browser's, theme to the OS setting. */

const T = {
  en: {
    "duel.title": "FlopVision — Duel",
    "duel.h": "You are challenged to a duel",
    "duel.intro": "The same 10 poker hands for both of you. Closer to GTO wins; on equal points, the faster one does.",
    "duel.open": "Open in FlopVision",
    "duel.noapp": "No app yet? Install it, then open this link again or enter the code on the Duel tab.",
    "duel.copy": "Copy the code",
    "duel.copied": "Copied",
    "duel.missing": "This link has no duel code. Ask your friend to send it again.",
    "duel.note": "A study tool: no money, no chips, no account.",

    "nav.features": "Features",
    "nav.privacy": "Privacy",
    "nav.terms": "Terms",
    "nav.support": "Support",
    "nav.learn": "Learn",
    "theme.toggle": "Theme",

    "index.title": "FlopVision — Poker Range & GTO Study Tool",
    "hero.tag": "See the flop the way solvers do. An offline poker range, equity and GTO study tool — private, fast, and made for your pocket.",
    "badges.soon": "Now on the App Store and Google Play",

    "feat.title": "What FlopVision does",
    "feat.sub": "Everything is computed on your device. No account needed.",
    "feat.range.h": "Range editor",
    "feat.range.p": "Weighted 13×13 matrix with standard notation and a saved-range library.",
    "feat.breakdown.h": "Board breakdown",
    "feat.breakdown.p": "See how ranges hit any flop, turn or river — made hands and draws.",
    "feat.equity.h": "Instant equity",
    "feat.equity.p": "Hand vs range and range vs range, computed locally in milliseconds.",
    "feat.gto.h": "GTO viewer",
    "feat.gto.p": "Rake-adjusted solver solutions for single-raised and 3-bet pots, with per-combo action frequencies.",
    "feat.trainer.h": "Trainer",
    "feat.trainer.p": "Quiz yourself on solver-correct flop decisions, hand after hand.",
    "feat.new": "New",
    "feat.aiwhy.h": "AI explains why",
    "feat.aiwhy.p": "Tap “Why?” after a trainer hand and get a short, plain explanation. 3 a day for free. On iPhone and Android.",
    "feat.aicoach.h": "Personal AI coach",
    "feat.aicoach.p": "Reads your Leak Map, shows what costs you the most and gives you a plan for the week. Part of Pro.",
    "feat.aihand.h": "Describe a hand",
    "feat.aihand.p": "Type or dictate a hand in your own words, and the cards, board and opponent range fill themselves in. Part of Pro.",
    "feat.duel.h": "Duel a friend",
    "feat.duel.p": "Send a link and play the same 10 hands. Closer to GTO wins; on equal points, the faster one does. On iPhone and Android.",
    "feat.bot.h": "Play the computer",
    "feat.bot.p": "No friend around? Take on a novice, a regular or an expert. Works offline, with no chips and no stakes.",
    "feat.learn.h": "Learn the basics",
    "feat.learn.p": "A cheat sheet with exact odds, 6 beginner mistakes and a 10-question quiz. Free and offline. On Android now, on iPhone soon.",
    "feat.leak.h": "Leak Map",
    "feat.leak.p": "Turns your trainer mistakes into weak themes — by spot, street and texture — that you can re-deal and drill.",
    "feat.streak.h": "Daily streak",
    "feat.streak.p": "Set a daily trainer goal of 5 or 10 hands and keep your streak alive day after day.",
    "feat.remind.h": "Gentle reminders",
    "feat.remind.p": "Opt-in, once a day and only while you have a streak to protect. Scheduled on the device, never from a server.",
    "feat.share.h": "Share as image",
    "feat.share.p": "Turn a range or an equity result into a clean card and send it to friends or your study group.",
    "feat.offline.h": "Private & offline",
    "feat.offline.p": "No tracking and no ads. The app works offline; only the optional AI answers need the internet.",

    "howto.title": "How to use it",
    "howto.sub": "From an empty matrix to a solver-backed decision in a few taps.",
    "howto.s1.h": "1 · Build a range",
    "howto.s1.p": "Tap cells in the 13×13 matrix, drop in a preset, or type standard notation — and save ranges to your library.",
    "howto.s2.h": "2 · Set the board",
    "howto.s2.p": "Pick the flop, turn and river cards you want to study.",
    "howto.s3.h": "3 · Read equity & breakdown",
    "howto.s3.p": "Instantly see how the range hits the board — made hands, draws, and equity versus another range.",
    "howto.s4.h": "4 · Study GTO",
    "howto.s4.p": "Pick a spot — single-raised or 3-bet, rake-adjusted — and read per-hand action frequencies straight from the solver.",
    "howto.s5.h": "5 · Train",
    "howto.s5.p": "Quiz yourself hand after hand and get instant, solver-correct feedback.",
    "howto.s6.h": "6 · Review your leaks",
    "howto.s6.p": "Open the Leak Map to see which spots, streets and textures you miss most — then re-deal and fix them.",

    "is.title": "A study tool — not gambling",
    "is.yes.h": "What it is",
    "is.yes.1": "An educational poker theory tool",
    "is.yes.2": "Real solver strategies, computed offline",
    "is.yes.3": "Affordable — one price, all spots",
    "is.yes.4": "Works with no account and no internet",
    "is.no.h": "What it is not",
    "is.no.1": "No real-money gambling, bets or casino",
    "is.no.2": "No connection to poker sites",
    "is.no.3": "No accounts, no tracking",

    "shots.title": "Inside the app",
    "shots.sub": "Real screens from the app.",
    "shots.cap1": "Range editor",
    "shots.cap2": "GTO strategy",
    "shots.cap3": "3-bet strategy",
    "shots.cap4": "Leak Map",
    "shots.cap5": "Trainer",
    "shots.cap6": "Spots",
    "shots.ph": "Screenshot\ncoming soon",

    "cta.h": "Study smarter, anywhere",
    "cta.p": "FlopVision is out on the App Store and Google Play.",
    "cta.btn": "Contact us",

    "footer.disclaimer": "FlopVision is an educational tool for studying poker theory. It offers no gambling of any kind.",
    "footer.contact": "Contact",
    "footer.rights": "© 2026 FlopVision",
    "social.telegram": "Telegram",
    "social.discord": "Discord",
    "support.community.h": "Community",
    "support.community.p": "Prefer to chat? Find us on Telegram or Discord — questions, bug reports and feature requests are all welcome.",

    "priv.title": "FlopVision — Privacy Policy",
    "priv.h": "Privacy Policy",
    "priv.date": "Effective date: December 26, 2026",
    "priv.who.h": "Who we are",
    "priv.who.p": "This app is developed and published by FlopVision. FlopVision is the developer and the data controller responsible for this app and this Privacy Policy. You can reach us at rekruit40@gmail.com.",
    "priv.sum.h": "Summary",
    "priv.sum.p": "FlopVision is a poker study tool that works offline. The app needs no account and uses no advertising or analytics SDKs. All poker calculations happen locally on your device. Data leaves the device only when you ask for an AI answer, as described below.",
    "priv.collect.h": "Data we collect",
    "priv.collect.p": "We receive no usage data, and your saved ranges and settings are stored only on your device until you uninstall the app. The one exception is the optional AI features.",
    "priv.ai.h": "AI features (optional)",
    "priv.ai.p": "AI answers work only after you agree in the app. When you ask for one, we send only what it needs: the training hand and its solved mix, your trainer statistics and recent mistakes, or the text you typed about a hand. Please do not type personal details. The request goes through our server on Google Cloud (EU) to OpenAI, which writes the answer. We attach a random app identifier to check your subscription and the daily limit; it is not sent to OpenAI. We do not store the hands, texts or answers. For the daily limits we keep only counters under scrambled forms of the identifier and network address, and delete them within a few days. OpenAI handles the request under its own policy: openai.com/policies. If you never use these features, nothing is sent except a check of whether they are switched on.",
    "priv.subs.h": "Subscriptions and purchases",
    "priv.subs.p": "If you buy an optional Pro subscription, payment is processed entirely by the app store. We never see your name, payment details or address. To validate subscription status the app uses RevenueCat, which receives an anonymous app-generated identifier and store purchase tokens; this data cannot be used by us to identify you. RevenueCat's privacy policy: revenuecat.com/privacy.",
    "priv.perm.h": "Permissions",
    "priv.perm.p": "FlopVision requests no sensitive permissions: no location, contacts, camera, or storage access beyond its own sandbox. The only optional permission is notifications — asked only if you turn on daily practice reminders. Reminders are scheduled on your device; no push server is involved. When you share an image, it is created on your device and sent only where you choose. A duel link works the same way: you send it yourself, and it carries only the set of hands, your ten marks and your time — no name and no contacts.",
    "priv.child.h": "Children",
    "priv.child.p": "FlopVision is an educational strategy tool that contains poker themes and is not directed at children. It offers no real-money gambling.",
    "priv.web.h": "This website",
    "priv.web.p": "The flopvision.app website (not the app) counts page visits with GoatCounter, a privacy-friendly analytics service. It uses no cookies, does not track you across sites and stores no personal data: only aggregate counts such as pages viewed, referring site, country, browser and screen size.",
    "priv.change.h": "Changes",
    "priv.change.p": "If this policy changes, the updated version will be published here with a new effective date before the change ships.",
    "priv.contact.h": "Contact",
    "priv.contact.p": "Questions about this policy: rekruit40@gmail.com",

    "terms.title": "FlopVision — Terms of Use",
    "terms.h": "Terms of Use (EULA)",
    "terms.date": "Effective date: July 7, 2026",
    "terms.intro.h": "Acceptance",
    "terms.intro.p": "By downloading or using FlopVision (\"the app\") you agree to these terms. If you do not agree, do not use the app.",
    "terms.license.h": "License",
    "terms.license.p": "We grant you a personal, non-exclusive, non-transferable license to use the app on devices you own or control, for your own study. You may not resell, redistribute, reverse-engineer, or extract the app's databases for redistribution.",
    "terms.edu.h": "Educational purpose",
    "terms.edu.p": "FlopVision is a poker-theory study tool. It provides no real-money gambling and does not connect to any real-money poker service. Strategy content is provided for educational purposes with no guarantee of results.",
    "terms.subs.h": "Subscriptions",
    "terms.subs.p": "Optional Pro features are sold as an auto-renewing subscription through the app store. Billing, renewals and refunds are handled by the store under its terms; manage or cancel in your store account.",
    "terms.warranty.h": "No warranty",
    "terms.warranty.p": "The app is provided \"as is\", without warranties of any kind. To the extent permitted by law, we are not liable for any damages arising from its use.",
    "terms.changes.h": "Changes",
    "terms.changes.p": "We may update these terms; the current version is always published here. Continued use after an update means acceptance.",
    "terms.contact.h": "Contact",
    "terms.contact.p": "Questions about these terms: rekruit40@gmail.com",

    "support.title": "FlopVision — Support",
    "support.h": "Support",
    "support.intro": "Need help or have feedback? We read every message.",
    "support.email.h": "Contact",
    "support.email.p": "Email us at rekruit40@gmail.com — please include your device model and app version so we can help faster.",
    "support.faq.h": "Frequently asked",
    "support.q1": "Does the app need the internet?",
    "support.a1": "No. All poker analysis runs offline on your device. The internet is needed only for optional extras: more strategy databases and AI answers.",
    "support.q2": "Is this real-money gambling?",
    "support.a2": "No. FlopVision is a study tool. There is no betting, no casino, and no connection to poker sites.",
    "support.q3": "How do subscriptions work?",
    "support.a3": "Core features are free. An optional Pro subscription unlocks extra spots, deeper breakdowns and unlimited trainer hands. Manage or cancel it in your app-store account.",
    "support.q4": "How do I restore a purchase?",
    "support.a4": "Open the app and use \"Restore purchases\" on the Pro screen; purchases are tied to your store account.",
    "support.q5": "How do duels work?",
    "support.a5": "On the Duel tab, tap “Challenge a friend”, play 10 hands and send the link. Your friend plays the same hands and sends the result back; open their link to see who won. Free users can start 3 duels a day, and accepting a challenge is always free. Needs version 1.0.9 or later, on iPhone or Android.",
    "support.back": "Back to home"
  },

  ru: {
    "duel.title": "FlopVision — Дуэль",
    "duel.h": "Вас вызвали на дуэль",
    "duel.intro": "Одни и те же 10 раздач для вас обоих. Побеждает тот, кто ближе к GTO, а при равных очках тот, кто быстрее.",
    "duel.open": "Открыть в FlopVision",
    "duel.noapp": "Ещё нет приложения? Установите его и снова откройте эту ссылку или введите код на вкладке «Дуэль».",
    "duel.copy": "Скопировать код",
    "duel.copied": "Скопировано",
    "duel.missing": "В этой ссылке нет кода дуэли. Попросите друга отправить её ещё раз.",
    "duel.note": "Учебный инструмент: без денег, фишек и регистрации.",

    "nav.features": "Возможности",
    "nav.privacy": "Конфиденциальность",
    "nav.terms": "Условия",
    "nav.support": "Поддержка",
    "nav.learn": "Обучение",
    "theme.toggle": "Тема",

    "index.title": "FlopVision — покерный тренажёр диапазонов и GTO",
    "hero.tag": "Смотри на флоп глазами солвера. Офлайн-инструмент для диапазонов, эквити и GTO — приватно, быстро и всегда в кармане.",
    "badges.soon": "Уже в App Store и Google Play",

    "feat.title": "Что умеет FlopVision",
    "feat.sub": "Всё считается на устройстве. Без аккаунта.",
    "feat.range.h": "Редактор диапазонов",
    "feat.range.p": "Взвешенная матрица 13×13, стандартная нотация и библиотека сохранённых диапазонов.",
    "feat.breakdown.h": "Разбор борда",
    "feat.breakdown.p": "Как диапазоны попадают в любой флоп, тёрн и ривер — готовые руки и дро.",
    "feat.equity.h": "Мгновенное эквити",
    "feat.equity.p": "Рука против диапазона и диапазон против диапазона — локально, за миллисекунды.",
    "feat.gto.h": "GTO-просмотр",
    "feat.gto.p": "Решения солвера с учётом рейка для single-raised и 3-бет потов, с частотами действий по каждому комбо.",
    "feat.trainer.h": "Тренажёр",
    "feat.trainer.p": "Проверяй себя на GTO-верных решениях на флопе, рука за рукой.",
    "feat.new": "Новое",
    "feat.aiwhy.h": "ИИ объясняет, почему так",
    "feat.aiwhy.p": "Нажми «Почему так?» после раздачи в тренажёре и получи короткое понятное объяснение. 3 в день бесплатно. Работает на iPhone и Android.",
    "feat.aicoach.h": "Личный тренер с ИИ",
    "feat.aicoach.p": "Читает твою Карту ликов, показывает, где ты теряешь больше всего, и составляет план на неделю. Входит в Pro.",
    "feat.aihand.h": "Расскажи раздачу",
    "feat.aihand.p": "Напиши или надиктуй раздачу своими словами: карты, борд и диапазон соперника подставятся сами. Входит в Pro.",
    "feat.duel.h": "Дуэль с другом",
    "feat.duel.p": "Отправь ссылку и сыграйте одни и те же 10 раздач. Побеждает тот, кто ближе к GTO, а при равных очках тот, кто быстрее. Работает на iPhone и Android.",
    "feat.bot.h": "Дуэль с компьютером",
    "feat.bot.p": "Нет друга рядом? Сразись с новичком, любителем или профи. Работает без интернета, без фишек и ставок.",
    "feat.learn.h": "Учёба для новичка",
    "feat.learn.p": "Шпаргалка с точными шансами, 6 ошибок новичка и тест из 10 вопросов. Бесплатно и без интернета. Уже на Android, скоро на iPhone.",
    "feat.leak.h": "Карта ликов",
    "feat.leak.p": "Превращает ошибки тренажёра в слабые темы — по споту, улице и текстуре — которые можно пересдать и отработать.",
    "feat.streak.h": "Серия дней",
    "feat.streak.p": "Поставь цель на день — 5 или 10 рук в тренажёре — и не прерывай серию изо дня в день.",
    "feat.remind.h": "Ненавязчивые напоминания",
    "feat.remind.p": "Только по твоему согласию, раз в день и только пока есть серия, которую стоит сохранить. Планируются на устройстве, без серверов.",
    "feat.share.h": "Поделиться картинкой",
    "feat.share.p": "Преврати диапазон или расчёт эквити в аккуратную карточку и отправь друзьям или в учебный чат.",
    "feat.offline.h": "Приватность и офлайн",
    "feat.offline.p": "Без слежки и рекламы. Приложение работает офлайн, интернет нужен только для ответов ИИ, и они по желанию.",

    "howto.title": "Как пользоваться",
    "howto.sub": "От пустой матрицы до решения на базе солвера — за несколько касаний.",
    "howto.s1.h": "1 · Собери диапазон",
    "howto.s1.p": "Отмечай клетки в матрице 13×13, ставь пресет или вводи стандартную нотацию — и сохраняй диапазоны в библиотеку.",
    "howto.s2.h": "2 · Задай борд",
    "howto.s2.p": "Выбери карты флопа, тёрна и ривера для изучения.",
    "howto.s3.h": "3 · Смотри эквити и разбор",
    "howto.s3.p": "Мгновенно видно, как диапазон попадает в борд — готовые руки, дро и эквити против другого диапазона.",
    "howto.s4.h": "4 · Изучай GTO",
    "howto.s4.p": "Выбери спот — single-raised или 3-бет, с учётом рейка — и читай частоты действий по каждой руке прямо из солвера.",
    "howto.s5.h": "5 · Тренируйся",
    "howto.s5.p": "Проверяй себя рука за рукой и получай мгновенный GTO-верный фидбек.",
    "howto.s6.h": "6 · Разбирай ошибки",
    "howto.s6.p": "Открой Карту ликов, чтобы увидеть, какие споты, улицы и текстуры даются хуже всего — и пересдай их, чтобы закрепить.",

    "is.title": "Инструмент для учёбы, а не азартная игра",
    "is.yes.h": "Что это",
    "is.yes.1": "Обучающий инструмент по теории покера",
    "is.yes.2": "Настоящие решения солвера, посчитанные офлайн",
    "is.yes.3": "Доступно — одна цена, все споты",
    "is.yes.4": "Работает без аккаунта и без интернета",
    "is.no.h": "Чем это не является",
    "is.no.1": "Никакой игры на деньги, ставок и казино",
    "is.no.2": "Нет связи с покер-румами",
    "is.no.3": "Нет аккаунтов и слежки",

    "shots.title": "Внутри приложения",
    "shots.sub": "Реальные экраны приложения.",
    "shots.cap1": "Редактор диапазонов",
    "shots.cap2": "GTO-стратегия",
    "shots.cap3": "3-бет стратегия",
    "shots.cap4": "Карта ликов",
    "shots.cap5": "Тренажёр",
    "shots.cap6": "Споты",
    "shots.ph": "Скриншот\nскоро",

    "cta.h": "Учись эффективнее, где угодно",
    "cta.p": "FlopVision уже в App Store и Google Play.",
    "cta.btn": "Связаться с нами",

    "footer.disclaimer": "FlopVision — обучающий инструмент по теории покера. Никаких азартных игр.",
    "footer.contact": "Контакт",
    "footer.rights": "© 2026 FlopVision",
    "social.telegram": "Telegram",
    "social.discord": "Discord",
    "support.community.h": "Сообщество",
    "support.community.p": "Удобнее в чате? Пишите в Telegram или Discord — вопросы, баг-репорты и пожелания приветствуются.",

    "priv.title": "FlopVision — Политика конфиденциальности",
    "priv.h": "Политика конфиденциальности",
    "priv.date": "Дата вступления в силу: 26 декабря 2026",
    "priv.who.h": "Кто мы",
    "priv.who.p": "Это приложение разрабатывается и издаётся FlopVision. FlopVision является разработчиком и контроллером данных, ответственным за это приложение и за настоящую Политику конфиденциальности. Связаться с нами: rekruit40@gmail.com.",
    "priv.sum.h": "Кратко",
    "priv.sum.p": "FlopVision — инструмент для изучения покера, который работает офлайн. Приложению не нужен аккаунт, рекламных и аналитических SDK в нём нет. Все покерные расчёты идут на устройстве. Данные покидают устройство, только если ты просишь ответ ИИ, подробности ниже.",
    "priv.collect.h": "Какие данные мы собираем",
    "priv.collect.p": "Данных об использовании мы не получаем, а сохранённые диапазоны и настройки лежат только на твоём устройстве, пока приложение не удалено. Единственное исключение — функции с ИИ, они по желанию.",
    "priv.ai.h": "Функции с ИИ (по желанию)",
    "priv.ai.p": "Ответы ИИ работают только после твоего согласия в приложении. Когда ты просишь ответ, уходит только нужное для него: раздача из тренажёра с её решением, статистика тренажёра и последние ошибки или твой текст о раздаче. Не пиши в нём личные данные. Запрос идёт через наш сервер в Google Cloud (ЕС) в OpenAI, который и пишет ответ. К запросу мы добавляем случайный номер приложения, чтобы проверить подписку и дневной лимит; в OpenAI он не передаётся. Раздачи, тексты и ответы мы не храним. Для дневных лимитов остаются только счётчики под зашифрованными номером и сетевым адресом, через несколько дней они удаляются. OpenAI обрабатывает запрос по своим правилам: openai.com/policies. Если ты не пользуешься этими функциями, отправляется только проверка, включены ли они.",
    "priv.subs.h": "Подписки и покупки",
    "priv.subs.p": "Если вы оформляете необязательную подписку Pro, оплату полностью проводит магазин приложений. Мы не видим ваше имя, платёжные данные и адрес. Для проверки статуса подписки приложение использует RevenueCat, который получает анонимный идентификатор и токены покупок магазина; по этим данным мы не можем вас опознать. Политика RevenueCat: revenuecat.com/privacy.",
    "priv.perm.h": "Разрешения",
    "priv.perm.p": "FlopVision не запрашивает чувствительных разрешений: ни геолокации, ни контактов, ни камеры, ни доступа к хранилищу вне своей песочницы. Единственное необязательное разрешение — уведомления: оно запрашивается, только если ты сам включаешь ежедневные напоминания. Напоминания планируются на устройстве, push-сервер не используется. Картинка, которой ты делишься, создаётся на устройстве и отправляется только туда, куда выберешь ты. Ссылка на дуэль работает так же: ты отправляешь её сам, и в ней только набор раздач, десять оценок и время, без имени и контактов.",
    "priv.child.h": "Дети",
    "priv.child.p": "FlopVision — обучающий инструмент со стратегической покерной тематикой, не предназначенный для детей. Никаких игр на реальные деньги.",
    "priv.web.h": "Этот сайт",
    "priv.web.p": "Сайт flopvision.app (не приложение) считает посещения страниц с помощью GoatCounter — сервиса статистики, бережного к приватности. Он не использует cookie, не отслеживает вас на других сайтах и не хранит персональных данных: только общие счётчики — просмотренные страницы, сайт-источник, страна, браузер и размер экрана.",
    "priv.change.h": "Изменения",
    "priv.change.p": "Если политика изменится, обновлённая версия будет опубликована здесь с новой датой до вступления изменений в силу.",
    "priv.contact.h": "Контакт",
    "priv.contact.p": "Вопросы по политике: rekruit40@gmail.com",

    "terms.title": "FlopVision — Условия использования",
    "terms.h": "Условия использования (EULA)",
    "terms.date": "Дата вступления в силу: 7 июля 2026",
    "terms.intro.h": "Принятие условий",
    "terms.intro.p": "Скачивая или используя FlopVision («приложение»), вы соглашаетесь с этими условиями. Если не согласны — не используйте приложение.",
    "terms.license.h": "Лицензия",
    "terms.license.p": "Мы предоставляем вам персональную, неисключительную, непередаваемую лицензию на использование приложения на ваших устройствах для личной учёбы. Запрещено перепродавать, распространять, декомпилировать приложение или извлекать его базы для распространения.",
    "terms.edu.h": "Образовательное назначение",
    "terms.edu.p": "FlopVision — инструмент изучения теории покера. Он не предлагает игру на реальные деньги и не подключается к покерным сервисам. Стратегический материал предоставляется в образовательных целях без гарантии результата.",
    "terms.subs.h": "Подписки",
    "terms.subs.p": "Необязательные функции Pro продаются как автопродлеваемая подписка через магазин приложений. Оплата, продление и возвраты обрабатываются магазином по его правилам; управлять и отменять — в аккаунте магазина.",
    "terms.warranty.h": "Отказ от гарантий",
    "terms.warranty.p": "Приложение предоставляется «как есть», без каких-либо гарантий. В пределах, допустимых законом, мы не несём ответственности за ущерб от его использования.",
    "terms.changes.h": "Изменения",
    "terms.changes.p": "Мы можем обновлять эти условия; актуальная версия всегда опубликована здесь. Продолжение использования после обновления означает согласие.",
    "terms.contact.h": "Контакт",
    "terms.contact.p": "Вопросы по условиям: rekruit40@gmail.com",

    "support.title": "FlopVision — Поддержка",
    "support.h": "Поддержка",
    "support.intro": "Нужна помощь или есть отзыв? Мы читаем каждое сообщение.",
    "support.email.h": "Контакт",
    "support.email.p": "Пишите на rekruit40@gmail.com — укажите модель устройства и версию приложения, чтобы мы помогли быстрее.",
    "support.faq.h": "Частые вопросы",
    "support.q1": "Нужен ли приложению интернет?",
    "support.a1": "Нет. Все покерные расчёты идут офлайн на устройстве. Интернет нужен только для дополнительного: баз стратегий и ответов ИИ.",
    "support.q2": "Это игра на реальные деньги?",
    "support.a2": "Нет. FlopVision — обучающий инструмент. Никаких ставок, казино и связи с покер-румами.",
    "support.q3": "Как работают подписки?",
    "support.a3": "Основные функции бесплатны. Необязательная подписка Pro открывает дополнительные споты, глубокий разбор и безлимитный тренажёр. Управлять и отменять — в аккаунте магазина.",
    "support.q4": "Как восстановить покупку?",
    "support.a4": "Откройте приложение и нажмите «Восстановить покупки» на экране Pro; покупки привязаны к аккаунту магазина.",
    "support.q5": "Как работают дуэли?",
    "support.a5": "На вкладке «Дуэль» нажми «Вызвать друга», сыграй 10 раздач и отправь ссылку. Друг сыграет те же раздачи и пришлёт результат: открой его ссылку и узнаешь, кто победил. Бесплатно можно начать 3 дуэли в день, принимать вызовы можно всегда. Нужна версия 1.0.9 или новее, на iPhone или Android.",
    "support.back": "На главную"
  },

  zh: {
    "duel.title": "FlopVision — 对决",
    "duel.h": "你收到了对决挑战",
    "duel.intro": "同样的 10 手牌，更接近 GTO 者获胜；得分相同则更快者获胜。",
    "duel.open": "在 FlopVision 中打开",
    "duel.noapp": "还没有应用？安装后重新打开此链接，或在“对决”页输入代码。",
    "duel.copy": "复制代码",
    "duel.copied": "已复制",
    "duel.missing": "此链接没有对决代码，请让好友重新发送。",
    "duel.note": "学习工具：无金钱、无筹码、无需账号。",

    "nav.features": "功能",
    "nav.privacy": "隐私",
    "nav.terms": "条款",
    "nav.support": "支持",
    "nav.learn": "学习",
    "theme.toggle": "主题",

    "index.title": "FlopVision — 扑克范围与 GTO 学习工具",
    "hero.tag": "像求解器一样看翻牌。离线的扑克范围、胜率与 GTO 学习工具——私密、快速，装进口袋。",
    "badges.soon": "已上架 App Store 与 Google Play",

    "feat.title": "FlopVision 能做什么",
    "feat.sub": "全部在你的设备上计算，无需账号。",
    "feat.range.h": "范围编辑器",
    "feat.range.p": "带权重的 13×13 矩阵、标准记号，以及已保存范围库。",
    "feat.breakdown.h": "牌面分解",
    "feat.breakdown.p": "查看范围如何击中任意翻牌、转牌或河牌——成手与听牌。",
    "feat.equity.h": "即时胜率",
    "feat.equity.p": "手牌对范围、范围对范围，本地毫秒级计算。",
    "feat.gto.h": "GTO 查看器",
    "feat.gto.p": "考虑抽水的求解器方案，涵盖单加注与 3-bet 底池，含每个组合的行动频率。",
    "feat.trainer.h": "训练器",
    "feat.trainer.p": "一手接一手地测试你在翻牌的 GTO 正确决策。",
    "feat.new": "新",
    "feat.aiwhy.h": "AI 告诉你为什么",
    "feat.aiwhy.p": "训练后点击“为什么？”，获取简短易懂的讲解。每天免费 3 次。支持 iPhone 和 Android。",
    "feat.aicoach.h": "AI 私人教练",
    "feat.aicoach.p": "读取你的漏洞图，指出失误最多的地方，并给出一周训练计划。Pro 功能。",
    "feat.aihand.h": "描述一手牌",
    "feat.aihand.p": "用自己的话输入或口述一手牌，手牌、牌面和对手范围会自动填入。Pro 功能。",
    "feat.duel.h": "与好友对决",
    "feat.duel.p": "发送链接，一起玩同样的 10 手牌。更接近 GTO 者获胜；得分相同则更快者获胜。支持 iPhone 和 Android。",
    "feat.bot.h": "与电脑对战",
    "feat.bot.p": "身边没有好友？挑战新手、常客或高手。离线可玩，无筹码、无赌注。",
    "feat.learn.h": "新手学习",
    "feat.learn.p": "精确概率速查表、新手的 6 个错误和 10 道测验题。免费，可离线使用。Android 已上线，iPhone 即将推出。",
    "feat.leak.h": "漏洞图",
    "feat.leak.p": "把训练器中的失误归类为薄弱主题——按场景、街道与牌面结构——可重新发牌并反复练习。",
    "feat.streak.h": "每日连续打卡",
    "feat.streak.p": "设定每日训练目标（5 或 10 手），让连续天数一天天延续下去。",
    "feat.remind.h": "贴心提醒",
    "feat.remind.p": "需你主动开启，每天最多一次，且仅在有连续天数需要保持时提醒。在设备上安排，绝不经由服务器。",
    "feat.share.h": "分享为图片",
    "feat.share.p": "把范围或胜率结果生成简洁的卡片，发送给朋友或学习群。",
    "feat.offline.h": "私密与离线",
    "feat.offline.p": "无追踪、无广告。应用可离线使用，只有可选的 AI 回答需要联网。",

    "howto.title": "如何使用",
    "howto.sub": "从空矩阵到基于求解器的决策，只需几次点击。",
    "howto.s1.h": "1 · 构建范围",
    "howto.s1.p": "点击 13×13 矩阵中的格子、套用预设，或输入标准记号——并可将范围保存到范围库。",
    "howto.s2.h": "2 · 设置牌面",
    "howto.s2.p": "选择你想研究的翻牌、转牌和河牌。",
    "howto.s3.h": "3 · 查看胜率与分解",
    "howto.s3.p": "即时了解范围如何击中牌面——成手、听牌，以及对另一范围的胜率。",
    "howto.s4.h": "4 · 学习 GTO",
    "howto.s4.p": "选择一个场景——单加注或 3-bet、考虑抽水——直接读取求解器给出的每手行动频率。",
    "howto.s5.h": "5 · 训练",
    "howto.s5.p": "一手接一手地测试自己，获得即时的、符合求解器的反馈。",
    "howto.s6.h": "6 · 复盘漏洞",
    "howto.s6.p": "打开漏洞图，看看哪些场景、街道和牌面结构最常出错——然后重新发牌并加以修正。",

    "is.title": "学习工具，而非赌博",
    "is.yes.h": "它是什么",
    "is.yes.1": "扑克理论学习工具",
    "is.yes.2": "真实的求解器策略，离线计算",
    "is.yes.3": "实惠——一个价格，所有场景",
    "is.yes.4": "无需账号、无需联网即可使用",
    "is.no.h": "它不是什么",
    "is.no.1": "没有真钱赌博、下注或赌场",
    "is.no.2": "不连接任何扑克平台",
    "is.no.3": "没有账号，没有追踪",

    "shots.title": "应用内一览",
    "shots.sub": "应用真实截图。",
    "shots.cap1": "范围编辑器",
    "shots.cap2": "GTO 策略",
    "shots.cap3": "3-bet 策略",
    "shots.cap4": "漏洞图",
    "shots.cap5": "训练器",
    "shots.cap6": "场景",
    "shots.ph": "截图\n即将上线",

    "cta.h": "随时随地更聪明地学习",
    "cta.p": "FlopVision 已在 App Store 与 Google Play 上线。",
    "cta.btn": "联系我们",

    "footer.disclaimer": "FlopVision 是用于学习扑克理论的教育工具，不提供任何形式的赌博。",
    "footer.contact": "联系",
    "footer.rights": "© 2026 FlopVision",
    "social.telegram": "Telegram",
    "social.discord": "Discord",
    "support.community.h": "社区",
    "support.community.p": "更喜欢聊天？可以在 Telegram 或 Discord 找到我们——欢迎提问、报告问题和提出功能建议。",

    "priv.title": "FlopVision — 隐私政策",
    "priv.h": "隐私政策",
    "priv.date": "生效日期：2026年12月26日",
    "priv.who.h": "我们是谁",
    "priv.who.p": "本应用由 FlopVision 开发和发布。FlopVision 是负责本应用及本隐私政策的开发者和数据控制者。你可以通过 rekruit40@gmail.com 与我们联系。",
    "priv.sum.h": "摘要",
    "priv.sum.p": "FlopVision 是一款可离线使用的扑克学习工具。应用无需账号，不使用广告或分析 SDK。所有扑克计算都在你的设备本地完成。只有当你请求 AI 回答时，数据才会离开设备，详见下文。",
    "priv.collect.h": "我们收集的数据",
    "priv.collect.p": "我们不会收到使用数据；你保存的范围和设置只存放在你的设备上，卸载应用即删除。唯一的例外是可选的 AI 功能。",
    "priv.ai.h": "AI 功能（可选）",
    "priv.ai.p": "AI 回答仅在你于应用内同意后才会启用。当你请求回答时，我们只发送所需内容：训练牌局及其求解结果、你的训练统计和最近的错误，或你输入的牌局描述。请勿输入个人信息。请求经由我们位于 Google Cloud（欧盟）的服务器发送给 OpenAI，由其生成回答。我们会附带一个随机应用编号，用于核对订阅和每日次数；该编号不会发送给 OpenAI。我们不保存牌局、文字或回答。为执行每日次数限制，我们只保留以散列形式的编号和网络地址记录的计数，并在几天内删除。OpenAI 按其自身政策处理请求：openai.com/policies。如果你从不使用这些功能，则只会发送一次功能是否开启的查询。",
    "priv.subs.h": "订阅与购买",
    "priv.subs.p": "如果你购买可选的 Pro 订阅，付款完全由应用商店处理。我们绝不会看到你的姓名、支付信息或地址。为验证订阅状态，应用使用 RevenueCat，它会收到一个匿名的应用生成标识符和商店购买凭证；我们无法用这些数据识别你。RevenueCat 隐私政策：revenuecat.com/privacy。",
    "priv.perm.h": "权限",
    "priv.perm.p": "FlopVision 不请求任何敏感权限：无定位、通讯录、相机，也不访问其沙盒之外的存储。唯一的可选权限是通知——仅在你开启每日练习提醒时才会请求。提醒在你的设备上安排，不涉及任何推送服务器。你分享的图片在设备上生成，只发送到你选择的地方。 对决链接也是如此：由你自己发送，仅包含牌局、十个评分和用时，不含姓名或联系人。",
    "priv.child.h": "儿童",
    "priv.child.p": "FlopVision 是含扑克主题的教育策略工具，并非面向儿童，也不提供任何真钱赌博。",
    "priv.web.h": "本网站",
    "priv.web.p": "flopvision.app 网站（而非应用）使用注重隐私的统计服务 GoatCounter 统计页面访问量。它不使用 Cookie，不跨网站跟踪您，也不存储个人数据：只记录汇总数据，例如浏览的页面、来源网站、国家/地区、浏览器和屏幕尺寸。",
    "priv.change.h": "变更",
    "priv.change.p": "如本政策变更，更新版本将在变更生效前以新的生效日期发布于此。",
    "priv.contact.h": "联系",
    "priv.contact.p": "关于本政策的问题：rekruit40@gmail.com",

    "terms.title": "FlopVision — 使用条款",
    "terms.h": "使用条款（EULA）",
    "terms.date": "生效日期：2026年7月7日",
    "terms.intro.h": "接受条款",
    "terms.intro.p": "下载或使用 FlopVision（“本应用”）即表示你同意这些条款。若不同意，请勿使用本应用。",
    "terms.license.h": "许可",
    "terms.license.p": "我们授予你个人的、非独占的、不可转让的许可，以在你拥有或控制的设备上用于个人学习。你不得转售、再分发、逆向工程本应用或提取其数据库用于再分发。",
    "terms.edu.h": "教育用途",
    "terms.edu.p": "FlopVision 是扑克理论学习工具。它不提供真钱赌博，也不连接任何真钱扑克服务。策略内容仅供教育用途，不保证任何结果。",
    "terms.subs.h": "订阅",
    "terms.subs.p": "可选的 Pro 功能通过应用商店以自动续订订阅方式出售。计费、续订和退款由商店按其条款处理；请在你的商店账号中管理或取消。",
    "terms.warranty.h": "免责声明",
    "terms.warranty.p": "本应用按“现状”提供，不含任何明示或默示的保证。在法律允许的范围内，我们不对因使用本应用产生的任何损害负责。",
    "terms.changes.h": "变更",
    "terms.changes.p": "我们可能更新这些条款；当前版本始终发布于此。更新后继续使用即表示接受。",
    "terms.contact.h": "联系",
    "terms.contact.p": "关于条款的问题：rekruit40@gmail.com",

    "support.title": "FlopVision — 支持",
    "support.h": "支持",
    "support.intro": "需要帮助或有反馈？我们会阅读每一条消息。",
    "support.email.h": "联系",
    "support.email.p": "请发邮件至 rekruit40@gmail.com——请附上你的设备型号和应用版本，以便我们更快帮助你。",
    "support.faq.h": "常见问题",
    "support.q1": "应用需要联网吗？",
    "support.a1": "不需要。所有扑克分析都在你的设备上离线运行。只有可选功能需要联网：额外的策略数据库和 AI 回答。",
    "support.q2": "这是真钱赌博吗？",
    "support.a2": "不是。FlopVision 是学习工具。没有下注、没有赌场，也不连接任何扑克平台。",
    "support.q3": "订阅如何运作？",
    "support.a3": "核心功能免费。可选的 Pro 订阅解锁更多场景、更深入的分解和无限训练手数。请在你的应用商店账号中管理或取消。",
    "support.q4": "如何恢复购买？",
    "support.a4": "打开应用，在 Pro 页面使用“恢复购买”；购买与你的商店账号绑定。",
    "support.q5": "对决怎么玩？",
    "support.a5": "在“对决”页点击“挑战好友”，完成 10 手牌并发送链接。好友玩同样的牌后把结果发回，打开对方的链接即可看到胜负。免费用户每天可发起 3 次对决，接受挑战始终免费。需要 1.0.9 或更高版本，支持 iPhone 和 Android。",
    "support.back": "返回首页"
  }
};

(function () {
  // English-only content pages (Learn) opt out of switching: <html data-en-only>.
  const EN_ONLY = document.documentElement.hasAttribute("data-en-only");

  function pickInitialLang() {
    if (EN_ONLY) return "en";
    const saved = localStorage.getItem("fv_lang");
    if (saved && T[saved]) return saved;
    const n = (navigator.language || "en").toLowerCase();
    if (n.startsWith("ru")) return "ru";
    if (n.startsWith("zh")) return "zh";
    return "en";
  }

  function applyLang(lang) {
    const dict = T[lang] || T.en;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = dict[key] != null ? dict[key] : T.en[key];
      if (val == null) return;
      if (el.tagName === "TITLE") { el.textContent = val; return; }
      el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-ph");
      const val = (dict[key] != null ? dict[key] : T.en[key]) || "";
      el.textContent = val;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (!EN_ONLY) localStorage.setItem("fv_lang", lang);
  }

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("fv_theme", theme || "");
  }

  function currentTheme() {
    // Dark is the site's default; only an explicit data-theme overrides it.
    return document.documentElement.getAttribute("data-theme") || "dark";
  }

  function updateThemeIcon() {
    const tb = document.getElementById("themeToggle");
    // Show the current theme's face: moon while dark, sun while light.
    if (tb) tb.textContent = currentTheme() === "light" ? "☀️" : "🌙";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(pickInitialLang());
    const savedTheme = localStorage.getItem("fv_theme");
    if (savedTheme) applyTheme(savedTheme);
    updateThemeIcon();

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
    const tb = document.getElementById("themeToggle");
    if (tb) tb.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
      updateThemeIcon();
    });
  });
})();
