document.addEventListener('DOMContentLoaded', () => {
    // --- 0. Магия Прелоадера и Тряски Экрана ---
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const preloaderMessage = document.getElementById('preloaderMessage');
    const mainContent = document.getElementById('mainContent'); // Получаем главный контент

    let progress = 0;

    function updateProgress(targetProgress, duration, callback) {
        const startProgress = progress;
        const startTime = Date.now();

        const animate = () => {
            const elapsedTime = Date.now() - startTime;
            const percentage = Math.min(1, elapsedTime / duration);
            progress = startProgress + (targetProgress - startProgress) * percentage;
            progressBar.style.width = `${progress}%`;
            progressText.textContent = `${Math.floor(progress)}%`;

            if (percentage < 1) {
                requestAnimationFrame(animate);
            } else {
                if (callback) callback();
            }
        };
        requestAnimationFrame(animate);
    }

    // Этап 1: Достигаем 99%
    updateProgress(99, 1500, () => { // Прогресс до 99% за 1.5 секунды
        // Этап 2: Висим на 99% 3 секунды
        setTimeout(() => {
            preloaderMessage.textContent = "Почти готово... или нет?";
            
            // Запускаем тряску экрана
            if (mainContent) {
                mainContent.classList.add('shake-active');
            }

            // Этап 3: Откат с 99% до 0%
            updateProgress(0, 1000, () => { // Откат за 1 секунду
                // Этап 4: Сообщение "Наебал" и скрытие
                preloaderMessage.textContent = "HAHHAAHHAAHAAHAHA!";
                preloaderMessage.style.color = 'var(--cyber-pink)'; // Яркий цвет для "Наебал"
                preloaderMessage.style.fontSize = '2.5em'; // Увеличим размер
                preloaderMessage.style.textShadow = '0 0 20px var(--cyber-pink)';
                preloaderMessage.style.fontWeight = 'bold'; // Жирный текст

                setTimeout(() => {
                    if (mainContent) {
                        mainContent.classList.remove('shake-active'); // Останавливаем тряску
                    }
                    preloader.classList.add('preloader-hidden');
                    document.body.classList.remove('no-scroll'); // Разрешаем скролл после загрузки
                }, 1000); // 1 секунда, чтобы прочитать "Наебал!"
            });
        }, 3000); // Висим 3 секунды на 99%
    });

    // --- 1. Бургер-меню для мобильных ---
    const burgerMenu = document.getElementById('burgerMenu');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burgerMenu && mainNav) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // --- 2. Плавный скролл по якорям ---
    document.querySelectorAll('a.nav-link, .cta-button').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = document.querySelector('.main-header').offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- 3. Анимации при скролле (Intersection Observer) ---
    const animatedSections = document.querySelectorAll('.animated-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedSections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- 4. Динамическая анимация иконок скиллов ---
    const skillSection = document.getElementById('skills');

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillCards = document.querySelectorAll('#skillsGrid .skill-card');
                skillCards.forEach((card, index) => {
                    card.querySelector('i').style.setProperty('--delay', `${index * 0.1}s`);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (skillSection) {
        skillObserver.observe(skillSection);
    }

    // --- 5. Модальное окно галереи ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const closeButton = document.querySelector('.close-button');

    function openGalleryModal(imageSrc) {
        modal.style.display = 'block';
        modalImage.src = imageSrc;
        document.body.classList.add('no-scroll');
    }

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            openGalleryModal(item.dataset.src);
        });
    });

    if (closeButton) {
        closeButton.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.classList.remove('no-scroll');
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        }
    });

    // --- 6. Динамический год и время в футере ---
    const currentYearSpan = document.getElementById('currentYear');
    const currentLocalTimeSpan = document.getElementById('currentLocalTime');
    const currentLocalTimeSpan2 = document.getElementById('currentLocalTime2');

    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    if (currentLocalTimeSpan || currentLocalTimeSpan2) {
        function updateLocalTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('ru-RU', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZone: 'Asia/Tashkent', // Часовой пояс для Ташкента/Ангрена
                timeZoneName: 'short'
            });
            if (currentLocalTimeSpan) {
                currentLocalTimeSpan.textContent = timeString;
            }
            if (currentLocalTimeSpan2) {
                currentLocalTimeSpan2.textContent = timeString;
            }
        }
        updateLocalTime();
        setInterval(updateLocalTime, 1000);
    }

});

// Функция для плавного скролла (если вызывается из HTML)
function smoothScroll(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerOffset = document.querySelector('.main-header').offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

}
const langToggle = document.getElementById('langToggle');
let currentLang = localStorage.getItem('siteLang') || 'ru';
let originalTexts = [];

const dictionary = {
    // --- Навигация ---
    "Главная": "HQ",
    "Обо мне": "The Legend",
    "Мои скиллы": "Arsenal",
    "Соцсети": "Network",
    "Контакты": "Ping Me",
    
    // --- Секция Hero ---
    "Привет, я": "Yo, I'm",
    "Фирдавс": "Firdavs",
    "Архитектор цифровых миров: Frontend & Backend.": "Digital World Architect: Frontend & Backend.",
    "Узнать больше обо мне": "Who is this guy?",

    // --- Биография ---
    "Добро пожаловать в мой уголок цифрового бытия.": "Welcome to my digital sanctuary.",
    "Меня зовут Фирдавс, и я тот, кто превращает идеи в работающий код": "I'm Firdavs, the one turning crazy ideas into solid code",
    "от виртуозных интерфейсов до мощных серверных систем.": "from sexy interfaces to beastly backend systems.",
    "Моя жизнь — это бесконечный лабиринт из строк кода": "My life is an endless maze of code lines",
    "где каждый баг – это вызов, а каждая успешная реализация – маленькая победа над хаосом.": "where every bug is a challenge and every deploy is a win over chaos.",
    
    "Дата рождения:": "Spawned on:",
    "Моё путешествие началось где-то в бескрайних просторах": "My journey started somewhere in the vastness of",
    "Млечного Пути": "The Milky Way",
    "и теперь я здесь, чтобы создавать.": "and now I'm here to dominate the web.",
    "Моя стихия –": "My element:",
    "Владею JavaScript и Python – языками, которые позволяют мне строить мосты между идеями и реальностью.": "I master JS and Python — the languages I use to bridge dreams and reality.",
    "Говорю на русском, английском, узбекском и понемногу на турецком.": "Fluent in Russian, English, Uzbek, and I can survive in Turkey.",
    "Люблю порядок в коде и управляемый хаос в мыслях.": "I love clean code and managed chaos in my head.",
    "И да, я \"красавчик\", как кто-то там говорил, а ещё обладаю феноменальным чувством юмора, особенно когда дело касается себя.": "And yeah, I'm a \"handsome devil\" with a god-tier sense of humor.",

    // --- Апгрейды ---
    "Последняя регенерация цифрового сознания:": "Last consciousness upload:",
    "Последние апгрейды:": "Latest patches:",
    "Полностью освоил JS (JavaScript) и Python, теперь они поют мне колыбельные.": "Mastered JS & Python, they literally sing me to sleep now.",
    "Оптимизировал процессы мышления на 146% – мозг работает как квантовый компьютер.": "Thinking speed boosted by 146%. Brain is now a quantum CPU.",
    "Почти бросил вредные привычки (ключевое слово: \"почти\", но прогресс налицо!).": "Almost quit bad habits (Keyword: ALMOST. But hey, progress!).",
    "Расширил границы своего цифрового влияния, готовлюсь к межгалактическому доминированию.": "Expanded digital influence. Preparing for galactic domination.",
    "Продолжаю свой путь по освоению космоса кодинга, ведь звезды зовут, а баги ждут!": "Coding through the cosmos. Stars are calling, bugs are waiting.",
    "Перешел на тёмную сторону CSS — теперь стили пишутся с закрытыми глазами и на ощупь.": "Joined the Dark Side of CSS. I style things blindfolded now.",
    "Разработал секретный алгоритм, позволяющий находить мемы быстрее, чем скорость света.": "Built a secret algorithm to hunt memes at light speed.",
    "И помни, если ты это читаешь, то ты уже попал в мою цифровую паутину. Выхода нет, только мемы и качественный код!": "FYI: If you're reading this, you're trapped in my web. No exit, just memes and clean code.",

    // --- Скиллы ---
    "Мои скиллы": "Arsenal",
    "(кратко и по делу)": "(no fluff, just facts)",
    "Мастерски создаю пользовательские интерфейсы, которые не только работают, но и восхищают.": "Crafting interfaces so smooth they'll make you cry.",
    "Строю надежные и масштабируемые серверные системы, которые держат весь сайт на плаву.": "Building backend beasts that keep the world running.",
    "Многоязычие": "Polyglot",
    "Говорю на нескольких языках, а значит, и мыслить могу нестандартно. Коммуникация - моё второе имя.": "I speak many languages, which means I think outside the box.",
    "Адаптивность": "Shape-shifter",
    "Быстро учусь, мгновенно адаптируюсь. Всегда в поиске новых знаний и решений.": "Fast learner, instant adapter. Always hunting for new tech.",

    // --- Портфолио ---
    "Портфолио": "Showcase",
    "Минимализм": "Clean AF",
    "Коммерческий сайт с каталогом, админ-панелью и управлением контентом.": "Commercial beast with catalog, admin panel, and full CMS.",
    "Каталог товаров": "Goods Catalog",
    "Админ-панель": "Control Room",
    "Открыть сайт →": "Check it out →",

    // --- Футер и Соцсети ---
    "Мои соцсети": "Find Me",
    "Мой личный Telegram": "Personal TG",
    "Мой Instagram": "Insta Vibe",
    "Мой TikTok": "TikTok Chaos",
    "ОБНОВЛЕНА ССЫЛКА": "LINK REBORN",
    "Мой Telegram-канал": "My Channel",
    "Мой профиль Steam": "Steam (Add me)",
    "Свяжитесь со мной": "Talk to Me",
    "Ваши мысли, предложения или просто дружеский привет из другого уголка вселенной? Пишите мне:": "Got ideas or just a hello from another galaxy? Drop a line:",
    "Или по электронной почте (я редко читаю, но вдруг):": "Or email me (I rarely check, but you might get lucky):",
    "Ваш цифровой мир. Сделано с душой.": "Your digital world. Crafted with soul.",
    "Навигация": "Links",
    "Связь": "Connect",
    "Загляни в канал": "Check the Channel",
    "Там тоже много интересного. Жми!": "Cool stuff inside. Don't be shy.",
    "Перейти": "Go",
    "Все права защищены.": "All rights secured.",
    "Построен с авангардом в": "Built with avant-garde in",
    "Проект запущен с ❤️ и 💻 из глубин космоса": "Launched with ❤️ and 💻 from deep space",
    "Млечный Путь":"The Milky Way (Local Tourist)"
};

function collectTextNodes() {
    originalTexts = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
        const parent = node.parentNode;
        if (parent && !['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME'].includes(parent.nodeName)) {
            const text = node.nodeValue.trim();
            if (text.length > 0) {
                originalTexts.push({ node: node, text: node.nodeValue });
            }
        }
    }
}

function switchLanguage(lang) {
    const keys = Object.keys(dictionary).sort((a, b) => b.length - a.length);

    originalTexts.forEach(item => {
        if (lang === "en") {
            let content = item.text;
            keys.forEach(key => {
                if (content.includes(key)) {
                    content = content.split(key).join(dictionary[key]);
                }
            });
            item.node.nodeValue = content;
        } else {
            item.node.nodeValue = item.text;
        }
    });

    document.documentElement.lang = lang;
    localStorage.setItem("siteLang", lang);
    if (langToggle) langToggle.textContent = lang === "ru" ? "ENG" : "RU";
    currentLang = lang;
}

if (langToggle) {
    collectTextNodes();
    if (currentLang === "en") {
        switchLanguage("en");
    }
    langToggle.addEventListener("click", () => {
        switchLanguage(currentLang === "ru" ? "en" : "ru");
    });
}
