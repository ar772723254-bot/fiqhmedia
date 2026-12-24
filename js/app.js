"use strict";

/* =========================================
   FIQH MEDIA EDUCATION
   АСОСИЙ JAVASCRIPT
   VERSION 2.0
========================================= */

(() => {

    /* =====================================
       01. ЁРДАМЧИ ФУНКЦИЯЛАР
    ===================================== */

    const $ = (selector) => {
        return document.querySelector(selector);
    };

    const $$ = (selector) => {
        return document.querySelectorAll(selector);
    };

    const TIME_ZONE = "Asia/Tashkent";

    const STORAGE_PREFIX = "fiqh-media-";


    /* =====================================
       02. ФАТВОЛАР
       НАМУНАВИЙ МАЪЛУМОТЛАР
    ===================================== */

    const fatwas = [

        {
            id: "fatwa-1",
            title: "Таҳорат қандай олинади?",
            category: "Таҳорат",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        },

        {
            id: "fatwa-2",
            title: "Сафарда намоз қандай ўқилади?",
            category: "Намоз",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        },

        {
            id: "fatwa-3",
            title: "Закот кимларга берилади?",
            category: "Закот",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        },

        {
            id: "fatwa-4",
            title: "Рўзага қандай ният қилинади?",
            category: "Рўза",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        },

        {
            id: "fatwa-5",
            title: "Жума намозининг шартлари қандай?",
            category: "Жума намози",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        },

        {
            id: "fatwa-6",
            title: "Ғусл қандай қилинади?",
            category: "Поклик",
            type: "fatwa",
            source: "Fatvo.uz",
            url: "https://fatvo.uz/"
        }

    ];


    /* =====================================
       03. ЯНГИЛИКЛАР
       НАМУНАВИЙ МАВЗУЛАР
    ===================================== */

    const news = [

        {
            id: "news-1",
            title: "Масжидлар ҳаёти",
            category: "Диний ҳаёт",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        },

        {
            id: "news-2",
            title: "Илм ва маърифат",
            category: "Маърифат",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        },

        {
            id: "news-3",
            title: "Қуръон таълими",
            category: "Таълим",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        },

        {
            id: "news-4",
            title: "Расмий эълонлар",
            category: "Эълонлар",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        },

        {
            id: "news-5",
            title: "Ҳаж ва умра",
            category: "Зиёрат",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        },

        {
            id: "news-6",
            title: "Оила ва тарбия",
            category: "Оила",
            type: "news",
            source: "Muslim.uz",
            url: "https://muslim.uz/"
        }

    ];


    /* =====================================
       04. БАРЧА МАТЕРИАЛЛАР
    ===================================== */

    const allArticles = [
        ...fatwas,
        ...news
    ];

    const articleMap = new Map(

        allArticles.map((article) => [

            article.id,
            article

        ])

    );


    /* =====================================
       05. БРАУЗЕР ХОТИРАСИ
    ===================================== */

    const storage = {

        get(key, fallback = null) {

            try {

                const value = localStorage.getItem(
                    STORAGE_PREFIX + key
                );

                if (value === null) {
                    return fallback;
                }

                return JSON.parse(value);

            } catch (error) {

                console.warn(
                    "Хотирадан маълумот ўқилмади.",
                    error
                );

                return fallback;

            }

        },

        set(key, value) {

            try {

                localStorage.setItem(

                    STORAGE_PREFIX + key,

                    JSON.stringify(value)

                );

                return true;

            } catch (error) {

                console.warn(
                    "Маълумот сақланмади.",
                    error
                );

                return false;

            }

        },

        remove(key) {

            try {

                localStorage.removeItem(
                    STORAGE_PREFIX + key
                );

                return true;

            } catch (error) {

                return false;

            }

        }

    };


    /* =====================================
       06. САҚЛАНГАН РЎЙХАТЛАР
    ===================================== */

    function getStoredList(key) {

        const value = storage.get(key, []);

        if (!Array.isArray(value)) {
            return [];
        }

        return [...new Set(value)].filter(

            (id) => articleMap.has(id)

        );

    }


    let bookmarks = getStoredList(
        "bookmarks"
    );

    let readingHistory = getStoredList(
        "history"
    );

    let toastTimer;

    let currentModal = "";


    /* =====================================
       07. БИЛДИРИШНОМАЛАР
    ===================================== */

    function showToast(message) {

        const toast = $("#toast");

        if (!toast) {
            return;
        }

        clearTimeout(toastTimer);

        toast.textContent = message;

        toast.hidden = false;

        toastTimer = setTimeout(() => {

            toast.hidden = true;

        }, 2800);

    }


    /* =====================================
       08. МАЪЛУМОТ ОЙНАСИ
    ===================================== */

    const infoModal = $("#infoModal");

    const modalTitle = $("#modalTitle");

    const modalContent = $("#modalContent");

    const closeModalButton = $("#closeModal");


    function openModal(title, mode = "info") {

        currentModal = mode;

        modalTitle.textContent = title;

        modalContent.replaceChildren();

        infoModal.setAttribute(
            "aria-labelledby",
            "modalTitle"
        );

        if (!infoModal.open) {

            infoModal.showModal();

        }

        infoModal.scrollTop = 0;

        return modalContent;

    }


    function closeModal() {

        if (infoModal.open) {

            infoModal.close();

        }

    }


    function showInformation(title, message) {

        const content = openModal(title);

        const paragraph = document.createElement(
            "p"
        );

        paragraph.textContent = message;

        content.append(paragraph);

    }


    closeModalButton.addEventListener(

        "click",

        closeModal

    );


    infoModal.addEventListener("close", () => {

        currentModal = "";

    });


    /* ОЙНАНИНГ ТАШҚАРИСИНИ БОСИБ ЁПИШ */

    infoModal.addEventListener("click", (event) => {

        if (event.target !== infoModal) {
            return;
        }

        const rect = infoModal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) {

            closeModal();

        }

    });


    /* =====================================
       09. КУНДУЗГИ ВА ТУНГИ РЕЖИМ
    ===================================== */

    const themeButton = $("#themeButton");

    const themeColor = $(
        'meta[name="theme-color"]'
    );


    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle(

            "dark-theme",

            isDark

        );

        themeButton.setAttribute(

            "aria-pressed",

            String(isDark)

        );

        themeButton.setAttribute(

            "aria-label",

            isDark
                ? "Кундузги режим"
                : "Тунги режим"

        );

        themeButton.title = isDark
            ? "Кундузги режим"
            : "Тунги режим";


        if (themeColor) {

            themeColor.setAttribute(

                "content",

                isDark ? "#152723" : "#17594E"

            );

        }


        if (isDark) {

            themeButton.innerHTML = `

                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >

                    <circle
                        cx="12"
                        cy="12"
                        r="4"
                    />

                    <path
                        d="M12 2V5
                           M12 19V22
                           M2 12H5
                           M19 12H22
                           M5 5L7 7
                           M17 17L19 19
                           M5 19L7 17
                           M17 7L19 5"
                    />

                </svg>

            `;

        } else {

            themeButton.innerHTML = `

                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >

                    <path
                        d="M20 14A9 9 0 0 1 10 4
                           A9 9 0 1 0 20 14Z"
                    />

                </svg>

            `;

        }

    }


    const savedTheme = storage.get(

        "theme",

        "light"

    );

    applyTheme(savedTheme);


    themeButton.addEventListener("click", () => {

        const isDark = document.body.classList.contains(
            "dark-theme"
        );

        const nextTheme = isDark
            ? "light"
            : "dark";

        applyTheme(nextTheme);

        storage.set("theme", nextTheme);

    });


    /* =====================================
       10. МИЛОДИЙ САНА
    ===================================== */

    const gregorianMonths = [

        "январь",
        "февраль",
        "март",
        "апрель",
        "май",
        "июнь",
        "июль",
        "август",
        "сентябрь",
        "октябрь",
        "ноябрь",
        "декабрь"

    ];


    const weekDays = [

        "Якшанба",
        "Душанба",
        "Сешанба",
        "Чоршанба",
        "Пайшанба",
        "Жума",
        "Шанба"

    ];


    function getTashkentDateParts(date) {

        const formatter = new Intl.DateTimeFormat(

            "en-GB",

            {

                timeZone: TIME_ZONE,

                year: "numeric",
                month: "numeric",
                day: "numeric"

            }

        );

        const parts = formatter.formatToParts(date);

        const values = {};

        parts.forEach((part) => {

            if (part.type !== "literal") {

                values[part.type] = Number(
                    part.value
                );

            }

        });

        return values;

    }


    function getGregorianDate(date) {

        const parts = getTashkentDateParts(date);

        const currentDay = new Date(

            Date.UTC(

                parts.year,

                parts.month - 1,

                parts.day

            )

        );

        const weekday = weekDays[

            currentDay.getUTCDay()

        ];

        const month = gregorianMonths[

            parts.month - 1

        ];

        return (
            weekday +
            ", " +
            parts.day +
            " " +
            month +
            ", " +
            parts.year
        );

    }


    /* =====================================
       11. ҲИЖРИЙ ТАҚВИМ
    ===================================== */

    const hijriMonths = [

        "Муҳаррам",
        "Сафар",
        "Рабиул аввал",
        "Рабиул охир",
        "Жумодул аввал",
        "Жумодул охир",
        "Ражаб",
        "Шаъбон",
        "Рамазон",
        "Шаввол",
        "Зулқаъда",
        "Зулҳижжа"

    ];


    function getHijriDate(date) {

        try {

            const formatter = new Intl.DateTimeFormat(

                "en-u-ca-islamic-civil",

                {

                    timeZone: TIME_ZONE,

                    day: "numeric",

                    month: "numeric",

                    year: "numeric"

                }

            );

            const calendar = formatter
                .resolvedOptions()
                .calendar;

            if (calendar !== "islamic-civil") {

                return null;

            }

            const parts = formatter.formatToParts(
                date
            );

            const getPart = (type) => {

                return parts.find(

                    (part) => part.type === type

                )?.value;

            };

            const day = Number(
                getPart("day")
            );

            const month = Number(
                getPart("month")
            );

            const year = Number(
                getPart("year")
            );

            if (

                !day ||

                !hijriMonths[month - 1] ||

                !year

            ) {

                return null;

            }

            return (

                day +

                " " +

                hijriMonths[month - 1] +

                ", " +

                year

            );

        } catch (error) {

            console.warn(

                "Ҳижрий санани ҳисоблаб бўлмади.",

                error

            );

            return null;

        }

    }


    /* =====================================
       12. САНАЛАРНИ ЯНГИЛАШ
    ===================================== */

    function updateDates() {

        const now = new Date();

        const gregorian = getGregorianDate(now);

        const hijri = getHijriDate(now);

        const currentDateElement = $("#currentDate");

        const hijriDateElement = $("#hijriDate");

        const currentYearElement = $("#currentYear");


        if (currentDateElement) {

            currentDateElement.textContent =
                gregorian;

        }


        if (hijriDateElement) {

            hijriDateElement.textContent = hijri

                ? "Тахминий: " + hijri

                : "Сана аниқланмади";

        }


        if (currentYearElement) {

            currentYearElement.textContent =

                getTashkentDateParts(now).year;

        }

    }


    updateDates();

    setInterval(updateDates, 60000);


    /* =====================================
       13. ҲИЖРИЙ ТАҚВИМ ОЙНАСИ
    ===================================== */

    $("#calendarButton").addEventListener(

        "click",

        () => {

            const now = new Date();

            const content = openModal(
                "Ҳижрий тақвим"
            );

            const gregorianLabel =
                document.createElement("strong");

            gregorianLabel.textContent =
                "Милодий сана";

            const gregorianText =
                document.createElement("p");

            gregorianText.textContent =
                getGregorianDate(now);

            const hijriLabel =
                document.createElement("strong");

            hijriLabel.textContent =
                "Ҳижрий сана";

            const hijriText =
                document.createElement("p");

            hijriText.textContent =

                getHijriDate(now) ||

                "Сана аниқланмади";


            const note = document.createElement("p");

            note.textContent =

                "Ҳижрий сана ҳисобий тақвим асосида "
                + "кўрсатилган. Ой кўриниши ва расмий "
                + "диний идора эълонига мувофиқ "
                + "фарқ қилиши мумкин.";


            content.append(

                gregorianLabel,

                gregorianText,

                hijriLabel,

                hijriText,

                note

            );

        }

    );


    /* =====================================
       14. ШАҲАР ТАНЛАШ
    ===================================== */

    const citySelect = $("#citySelect");

    const savedCity = storage.get(

        "city",

        "Хонобод"

    );


    const cityExists = Array.from(

        citySelect.options

    ).some((option) => {

        return option.value === savedCity;

    });


    if (cityExists) {

        citySelect.value = savedCity;

    }


    /* =====================================
       15. НАМОЗ ВАҚТЛАРИ
    ===================================== */

    const prayerElements = {

        juma: "jumaTime",

        fajr: "fajrTime",

        dhuhr: "dhuhrTime",

        asr: "asrTime",

        maghrib: "maghribTime",

        isha: "ishaTime"

    };


    function resetPrayerTimes() {

        Object.values(prayerElements).forEach(

            (elementId) => {

                const element =
                    document.getElementById(elementId);

                if (element) {

                    element.textContent = "—:—";

                }

            }

        );

        $$(".prayer-card").forEach((card) => {

            card.classList.remove("current");

        });

        const prayerStatus = $("#prayerStatus");

        if (prayerStatus) {

            prayerStatus.textContent =

                citySelect.value +

                " учун тасдиқланган намоз "
                + "вақтлари ҳали уланмаган.";

        }

    }


    citySelect.addEventListener("change", () => {

        const city = citySelect.value;

        storage.set("city", city);

        resetPrayerTimes();

        showToast(

            city + " танланди"

        );

    });


    resetPrayerTimes();


    /* =====================================
       16. КИРИЛЛДАН ЛОТИНГА ЎГИРИШ
       ҚИДИРУВ УЧУН
    ===================================== */

    const transliterationMap = {

        "а": "a",
        "б": "b",
        "в": "v",
        "г": "g",
        "д": "d",
        "е": "e",
        "ё": "yo",
        "ж": "j",
        "з": "z",
        "и": "i",
        "й": "y",
        "к": "k",
        "л": "l",
        "м": "m",
        "н": "n",
        "о": "o",
        "п": "p",
        "р": "r",
        "с": "s",
        "т": "t",
        "у": "u",
        "ф": "f",
        "х": "x",
        "ц": "ts",
        "ч": "ch",
        "ш": "sh",
        "щ": "sh",
        "ъ": "",
        "ы": "i",
        "ь": "",
        "э": "e",
        "ю": "yu",
        "я": "ya",
        "ў": "o",
        "қ": "q",
        "ғ": "g",
        "ҳ": "h"

    };


    function normalizeText(text) {

        if (typeof text !== "string") {
            return "";
        }

        return text

            .normalize("NFC")

            .toLowerCase()

            .replace(
                /[’‘ʻʼ`´'ʹʽ]/g,
                ""
            )

            .split("")

            .map((character) => {

                return transliterationMap[
                    character
                ] ?? character;

            })

            .join("")

            .replace(
                /[.,!?;:()،—–-]/g,
                " "
            )

            .replace(/\s+/g, " ")

            .trim();

    }


    /* =====================================
       17. МАҚОЛА КАРТОЧКАСИ
    ===================================== */

    function createArticleCard(article) {

        const card = document.createElement(
            "article"
        );

        card.className = "article-card";

        card.dataset.articleId = article.id;


        /* МАҚОЛАНИ ОЧИШ */

        const openButton = document.createElement(
            "button"
        );

        openButton.type = "button";

        openButton.className = "article-open";


        /* МАҚОЛА БЕЛГИСИ */

        const icon = document.createElement(
            "span"
        );

        icon.className = article.type === "news"

            ? "article-icon news-icon"

            : "article-icon";

        icon.setAttribute(
            "aria-hidden",
            "true"
        );

        icon.textContent = article.type === "news"

            ? "▤"

            : "☷";


        /* МАҚОЛА МАЪЛУМОТЛАРИ */

        const information = document.createElement(
            "span"
        );

        information.className =
            "article-information";


        /* САРЛАВҲА */

        const title = document.createElement(
            "span"
        );

        title.className = "article-title";

        title.textContent = article.title;


        /* БЎЛИМ */

        const category = document.createElement(
            "span"
        );

        category.className = "article-category";

        category.textContent = article.category;


        information.append(

            title,

            category

        );


        openButton.append(

            icon,

            information

        );


        openButton.addEventListener(

            "click",

            () => {

                openArticle(article);

            }

        );


        /* САҚЛАШ ТУГМАСИ */

        const saveButton = document.createElement(
            "button"
        );

        saveButton.type = "button";

        saveButton.className = "save-button";

        saveButton.dataset.id = article.id;

        saveButton.innerHTML = `

            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
            >

                <path
                    d="M6 3H18V21L12 17L6 21Z"
                />

            </svg>

        `;


        setBookmarkButtonState(

            saveButton,

            article

        );


        saveButton.addEventListener(

            "click",

            () => {

                toggleBookmark(article.id);

            }

        );


        card.append(

            openButton,

            saveButton

        );

        return card;

    }


    /* =====================================
       18. МАҚОЛАЛАРНИ ЧИҚАРИШ
    ===================================== */

    function renderArticles(container, articles) {

        if (!container) {
            return;
        }

        container.replaceChildren();

        const fragment =
            document.createDocumentFragment();

        articles.forEach((article) => {

            const card = createArticleCard(
                article
            );

            fragment.append(card);

        });

        container.append(fragment);

    }


    /* =====================================
       19. МАҚОЛАНИ ОЧИШ
    ===================================== */

    function openArticle(article) {

        if (!article) {
            return;
        }

        addToHistory(article.id);

        const content = openModal(

            article.title,

            "article"

        );


        const category = document.createElement(
            "strong"
        );

        category.textContent = article.category;


        const description = document.createElement(
            "p"
        );


        if (article.type === "fatwa") {

            description.textContent =

                "Бу намунавий савол. "
                + "Расмий фатво матни ҳали уланмаган. "
                + "Ишончли жавоб учун манбага мурожаат қилинг.";

        } else {

            description.textContent =

                "Бу намунавий мавзу. "
                + "Расмий янгиликлар ҳали уланмаган.";

        }


        const sourceLabel = document.createElement(
            "strong"
        );

        sourceLabel.textContent = "Манба";


        const sourceLink = document.createElement(
            "a"
        );

        sourceLink.href = article.url;

        sourceLink.target = "_blank";

        sourceLink.rel = "noopener noreferrer";

        sourceLink.textContent =

            article.source +

            " бош саҳифасига ўтиш ↗";


        /* САҚЛАШ ТУГМАСИ */

        const saveAction = document.createElement(
            "button"
        );

        saveAction.type = "button";

        saveAction.className = "primary-button";


        function updateActionText() {

            const isSaved = bookmarks.includes(
                article.id
            );

            saveAction.textContent = isSaved

                ? "Сараланганлардан олиб ташлаш"

                : "Сараланганларга қўшиш";

            saveAction.setAttribute(

                "aria-pressed",

                String(isSaved)

            );

        }


        updateActionText();


        saveAction.addEventListener(

            "click",

            () => {

                toggleBookmark(article.id);

                updateActionText();

            }

        );


        content.append(

            category,

            description,

            sourceLabel,

            sourceLink,

            saveAction

        );

    }


    /* =====================================
       20. САРАЛАНГАНЛАРНИ БОШҚАРИШ
    ===================================== */

    function setBookmarkButtonState(

        button,

        article

    ) {

        const isSaved = bookmarks.includes(
            article.id
        );

        button.classList.toggle(

            "saved",

            isSaved

        );

        button.setAttribute(

            "aria-pressed",

            String(isSaved)

        );

        button.setAttribute(

            "aria-label",

            isSaved

                ? article.title +
                  " — сараланганлардан олиб ташлаш"

                : article.title +
                  " — сараланганларга қўшиш"

        );

        button.title = isSaved

            ? "Олиб ташлаш"

            : "Сақлаш";

    }


    /* =====================================
       21. САҚЛАНГАНЛАР СОНИ
    ===================================== */

    function updateBookmarkUI() {

        const count = $("#bookmarkCount");

        if (count) {

            count.textContent = String(
                bookmarks.length
            );

            count.hidden = bookmarks.length === 0;

        }

        $$(".save-button").forEach((button) => {

            const article = articleMap.get(
                button.dataset.id
            );

            if (article) {

                setBookmarkButtonState(

                    button,

                    article

                );

            }

        });

    }


    /* =====================================
       22. САҚЛАШ ВА ОЛИБ ТАШЛАШ
    ===================================== */

    function toggleBookmark(id) {

        if (!articleMap.has(id)) {

            return;

        }

        const exists = bookmarks.includes(id);

        if (exists) {

            bookmarks = bookmarks.filter(

                (itemId) => itemId !== id

            );

        } else {

            bookmarks.unshift(id);

        }

        const saved = storage.set(

            "bookmarks",

            bookmarks

        );


        updateBookmarkUI();


        if (currentModal === "bookmarks") {

            showBookmarks();

        }


        if (!saved) {

            showToast(

                "Ўзгариш фақат жорий сеансда сақланди."

            );

            return;

        }


        if (exists) {

            showToast(

                "Сараланганлардан олиб ташланди"

            );

        } else {

            showToast(

                "Сараланганларга қўшилди"

            );

        }

    }


    /* =====================================
       23. ID БЎЙИЧА МАТЕРИАЛЛАРНИ ТОПИШ
    ===================================== */

    function findArticlesByIds(ids) {

        return ids

            .map((id) => {

                return articleMap.get(id);

            })

            .filter(Boolean);

    }


    /* =====================================
       24. САРАЛАНГАНЛАР ОЙНАСИ
    ===================================== */

    function showBookmarks() {

        const content = openModal(

            "Сараланганлар",

            "bookmarks"

        );

        const savedArticles = findArticlesByIds(
            bookmarks
        );


        if (savedArticles.length === 0) {

            const message = document.createElement(
                "p"
            );

            message.textContent =

                "Ҳозирча сақланган фатво ёки "
                + "янгиликлар мавжуд эмас.";

            content.append(message);

            return;

        }


        const total = document.createElement(
            "strong"
        );

        total.textContent =

            "Жами " +

            savedArticles.length +

            " та материал";


        const list = document.createElement(
            "div"
        );

        list.className = "article-list";

        renderArticles(

            list,

            savedArticles

        );

        content.append(

            total,

            list

        );

    }


    $("#bookmarksButton").addEventListener(

        "click",

        showBookmarks

    );


    $("#savedButton").addEventListener(

        "click",

        showBookmarks

    );


    /* =====================================
       25. ЎҚИШ ТАРИХИ
    ===================================== */

    function addToHistory(id) {

        if (!articleMap.has(id)) {

            return;

        }

        readingHistory = readingHistory.filter(

            (itemId) => itemId !== id

        );

        readingHistory.unshift(id);

        readingHistory = readingHistory.slice(

            0,

            50

        );

        storage.set(

            "history",

            readingHistory

        );

    }


    function showHistory() {

        const content = openModal(

            "Ўқиш тарихи",

            "history"

        );

        const articles = findArticlesByIds(
            readingHistory
        );


        if (articles.length === 0) {

            const message = document.createElement(
                "p"
            );

            message.textContent =

                "Ҳозирча ўқиш тарихи бўш.";

            content.append(message);

            return;

        }


        const heading = document.createElement(
            "strong"
        );

        heading.textContent =
            "Охирги кўрилган материаллар";


        const list = document.createElement(
            "div"
        );

        list.className = "article-list";


        renderArticles(

            list,

            articles

        );


        content.append(

            heading,

            list

        );

    }


    $("#historyButton").addEventListener(

        "click",

        showHistory

    );


    /* =====================================
       26. ҚИДИРУВ ТИЗИМИ
    ===================================== */

    const searchButton = $("#searchButton");

    const searchPanel = $("#searchPanel");

    const searchInput = $("#searchInput");

    const searchResults = $("#searchResults");

    const closeSearchButton = $("#closeSearch");


    function openSearch() {

        closeMobileMenu();

        searchPanel.hidden = false;

        searchButton.setAttribute(

            "aria-expanded",

            "true"

        );

        searchInput.focus();

    }


    function closeSearch(restoreFocus = true) {

        searchPanel.hidden = true;

        searchInput.value = "";

        searchResults.replaceChildren();

        searchButton.setAttribute(

            "aria-expanded",

            "false"

        );

        if (restoreFocus) {

            searchButton.focus();

        }

    }


    searchButton.setAttribute(

        "aria-controls",

        "searchPanel"

    );

    searchButton.setAttribute(

        "aria-expanded",

        "false"

    );


    searchButton.addEventListener(

        "click",

        () => {

            if (searchPanel.hidden) {

                openSearch();

            } else {

                closeSearch();

            }

        }

    );


    closeSearchButton.addEventListener(

        "click",

        () => {

            closeSearch();

        }

    );


    /* =====================================
       27. ҚИДИРУВ ИНДЕКСИ
    ===================================== */

    const searchIndex = allArticles.map(

        (article) => {

            const text = [

                article.title,

                article.category,

                article.source

            ].join(" ");

            return {

                article,

                normalizedText:
                    normalizeText(text)

            };

        }

    );


    /* =====================================
       28. ҚИДИРУВ НАТИЖАЛАРИ
    ===================================== */

    function performSearch() {

        const query = normalizeText(
            searchInput.value
        );

        searchResults.replaceChildren();


        if (!query) {

            return;

        }


        const words = query.split(" ").filter(
            Boolean
        );


        const results = searchIndex

            .filter((item) => {

                return words.every((word) => {

                    return item.normalizedText.includes(
                        word
                    );

                });

            })

            .map((item) => item.article);


        if (results.length === 0) {

            const message = document.createElement(
                "p"
            );

            message.textContent =

                "Ҳеч нарса топилмади. "
                + "Бошқа сўз билан қидириб кўринг.";

            searchResults.append(message);

            return;

        }


        const resultCount = document.createElement(
            "p"
        );

        resultCount.textContent =

            results.length +

            " та материал топилди";


        const list = document.createElement(
            "div"
        );

        list.className = "article-list";


        renderArticles(

            list,

            results

        );


        searchResults.append(

            resultCount,

            list

        );

    }


    searchInput.addEventListener(

        "input",

        performSearch

    );


    searchInput.addEventListener(

        "keydown",

        (event) => {

            if (event.key === "Enter") {

                event.preventDefault();

                performSearch();

            }

        }

    );


    /* =====================================
       29. МОБИЛ МЕНЮ
    ===================================== */

    const menuButton = $("#menuButton");

    const mobileMenu = $("#mobileMenu");


    function closeMobileMenu() {

        mobileMenu.hidden = true;

        menuButton.setAttribute(

            "aria-expanded",

            "false"

        );

    }


    function openMobileMenu() {

        closeSearch(false);

        mobileMenu.hidden = false;

        menuButton.setAttribute(

            "aria-expanded",

            "true"

        );

    }


    menuButton.addEventListener(

        "click",

        () => {

            if (mobileMenu.hidden) {

                openMobileMenu();

            } else {

                closeMobileMenu();

            }

        }

    );


    $$("#mobileMenu a").forEach((link) => {

        link.addEventListener(

            "click",

            closeMobileMenu

        );

    });


    /* МЕНЮ ТАШҚАРИСИНИ БОСГАНДА */

    document.addEventListener(

        "click",

        (event) => {

            if (mobileMenu.hidden) {

                return;

            }

            if (

                !mobileMenu.contains(event.target) &&

                !menuButton.contains(event.target)

            ) {

                closeMobileMenu();

            }

        }

    );


    /* =====================================
       30. КЛАВИАТУРА БОШҚАРУВИ
    ===================================== */

    document.addEventListener(

        "keydown",

        (event) => {

            if (event.key !== "Escape") {

                return;

            }

            const openedDialog = document.querySelector(
                "dialog[open]"
            );

            if (openedDialog) {

                return;

            }

            if (!searchPanel.hidden) {

                closeSearch();

            }

            if (!mobileMenu.hidden) {

                closeMobileMenu();

                menuButton.focus();

            }

        }

    );


    /* =====================================
       31. ФАОЛ НАВИГАЦИЯ
    ===================================== */

    function setActiveNavigation(sectionId) {

        const target = "#" + sectionId;

        $$(".nav-link, .bottom-link").forEach(

            (link) => {

                const isActive =

                    link.getAttribute("href") === target;

                link.classList.toggle(

                    "active",

                    isActive

                );

                if (isActive) {

                    link.setAttribute(

                        "aria-current",

                        "location"

                    );

                } else {

                    link.removeAttribute(
                        "aria-current"
                    );

                }

            }

        );

    }


    function updateActiveNavigation() {

        const currentHash = window.location.hash;

        const sectionId = currentHash

            ? currentHash.substring(1)

            : "home";

        setActiveNavigation(sectionId);

    }


    window.addEventListener(

        "hashchange",

        updateActiveNavigation

    );


    /* =====================================
       32. САҲИФА БЎЛИМЛАРИГА ЎТИШ
    ===================================== */

    $$('a[href^="#"]').forEach((link) => {

        link.addEventListener(

            "click",

            () => {

                const href = link.getAttribute(
                    "href"
                );

                if (!href || href === "#") {

                    return;

                }

                closeMobileMenu();

                if (!searchPanel.hidden) {

                    closeSearch(false);

                }

                if (href !== "#quran") {

                    setActiveNavigation(

                        href.substring(1)

                    );

                }

            }

        );

    });


    updateActiveNavigation();


    /* =====================================
       33. ЭКРАН ЎЛЧАМИ ЎЗГАРГАНДА
    ===================================== */

    const desktopMedia = window.matchMedia(

        "(min-width: 951px)"

    );


    function handleScreenChange(event) {

        if (event.matches) {

            closeMobileMenu();

        }

    }


    if (

        typeof desktopMedia.addEventListener

        === "function"

    ) {

        desktopMedia.addEventListener(

            "change",

            handleScreenChange

        );

    }


    /* =====================================
       34. ҚУРЪОНИ КАРИМ БЎЛИМИ
    ===================================== */

    /*
       Қуръони Карим мутолааси алоҳида
       js/reader.js файли орқали бошқарилади.

       Арабча матнлар ва таржималар
       js/verses.js файлидан олинади.
    */


    function checkQuranReader() {

        const readButton = $("#readQuran");

        if (!readButton) {

            return;

        }


        const readerDialog = $("#qr");


        if (readerDialog) {

            readButton.setAttribute(

                "aria-controls",

                "qr"

            );

            readButton.setAttribute(

                "aria-haspopup",

                "dialog"

            );

            return;

        }


        /*
           Қуръон файллари ҳали
           жойлаштирилмаган ҳолат учун.
        */

        function showReaderWarning(event) {

            if ($("#qr")) {

                return;

            }

            event.preventDefault();

            showInformation(

                "Қуръони Карим",

                "Қуръон мутолааси учун керакли "
                + "файллар ҳали тўлиқ юкланмаган. "
                + "Кейинроқ қайта уриниб кўринг."

            );

        }


        readButton.addEventListener(

            "click",

            showReaderWarning

        );


        $$('a[href="#quran"]').forEach(

            (link) => {

                link.addEventListener(

                    "click",

                    showReaderWarning

                );

            }

        );

    }


    if (document.readyState === "complete") {

        checkQuranReader();

    } else {

        window.addEventListener(

            "load",

            checkQuranReader,

            {

                once: true

            }

        );

    }


    /* =====================================
       35. ҚИБЛА ЙЎНАЛИШИ
    ===================================== */

    $("#qiblaButton").addEventListener(

        "click",

        () => {

            showInformation(

                "Қибла йўналиши",

                "Жойлашувни аниқлаш ва Қибла "
                + "йўналишини ҳисоблаш хизмати "
                + "кейинги босқичда уланади."

            );

        }

    );


    /* =====================================
       36. ИНТЕРНЕТ ҲОЛАТИ
    ===================================== */

    window.addEventListener(

        "offline",

        () => {

            showToast(

                "Интернет алоқаси узилди."

            );

        }

    );


    window.addEventListener(

        "online",

        () => {

            showToast(

                "Интернет алоқаси тикланди."

            );

        }

    );


    /* =====================================
       37. БРАУЗЕР ОЙНАЛАРИ ЎРТАСИДА
       МАЪЛУМОТЛАРНИ ЯНГИЛАШ
    ===================================== */

    window.addEventListener(

        "storage",

        (event) => {

            if (

                event.key ===

                STORAGE_PREFIX + "bookmarks"

            ) {

                bookmarks = getStoredList(
                    "bookmarks"
                );

                updateBookmarkUI();

                if (currentModal === "bookmarks") {

                    showBookmarks();

                }

            }


            if (

                event.key ===

                STORAGE_PREFIX + "history"

            ) {

                readingHistory = getStoredList(
                    "history"
                );

                if (currentModal === "history") {

                    showHistory();

                }

            }


            if (

                event.key ===

                STORAGE_PREFIX + "theme"

            ) {

                const theme = storage.get(

                    "theme",

                    "light"

                );

                applyTheme(theme);

            }


            if (

                event.key ===

                STORAGE_PREFIX + "city"

            ) {

                const city = storage.get(

                    "city",

                    "Хонобод"

                );

                const exists = Array.from(

                    citySelect.options

                ).some((option) => {

                    return option.value === city;

                });

                if (exists) {

                    citySelect.value = city;

                    resetPrayerTimes();

                }

            }

        }

    );


    /* =====================================
       38. САҲИФАГА ҚАЙТИЛГАНДА
    ===================================== */

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.visibilityState === "visible") {

                updateDates();

            }

        }

    );


    /* =====================================
       39. ТАРИФЛАР БИЛАН МУВОФИҚЛИК
    ===================================== */

    /*
       Тарифлар ойнасининг бошқарув коди
       index.html ичида жойлашган.

       Шунинг учун бу ерда такрорий
       тарифлар бошқаруви яратилмайди.
    */


    const pricingModal = $("#pricingModal");


    if (pricingModal) {

        pricingModal.addEventListener(

            "close",

            () => {

                document.body.classList.remove(
                    "pricing-open"
                );

            }

        );

    }


    /* =====================================
       40. ДАСТУРНИ ИШГА ТУШИРИШ
    ===================================== */

    function initializeApp() {

        /* ФАТВОЛАРНИ ЧИҚАРИШ */

        renderArticles(

            $("#fatwaList"),

            fatwas

        );


        /* ЯНГИЛИКЛАРНИ ЧИҚАРИШ */

        renderArticles(

            $("#newsList"),

            news

        );


        /* САРАЛАНГАНЛАРНИ ЯНГИЛАШ */

        updateBookmarkUI();


        /* САНАЛАРНИ ЯНГИЛАШ */

        updateDates();


        /* НАВИГАЦИЯНИ ЯНГИЛАШ */

        updateActiveNavigation();


        /* ДАСТУР ҲОЛАТИ */

        console.info(

            "Fiqh Media Education — асосий дастур ишга тушди."

        );

    }


    initializeApp();


    /* =====================================
       FIQH MEDIA EDUCATION
       APP.JS КОДИ ТУГАДИ
    ===================================== */

})();
