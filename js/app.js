"use strict";

/* =====================================
   FIQH MEDIA — APP
===================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) =>
    document.querySelectorAll(selector);


/* =====================================
   БИРИНЧИ БОСҚИЧ НАМУНАЛАРИ
   Расмий фатво ва хабарлар уланмаган.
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
    }
];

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
    }
];

const allArticles = [...fatwas, ...news];


/* =====================================
   МАҲАЛЛИЙ ХОТИРА
===================================== */

const storage = {
    get(key, fallback) {
        try {
            const value = localStorage.getItem(
                `fiqh-media-${key}`
            );

            return value === null
                ? fallback
                : JSON.parse(value);

        } catch {
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(
                `fiqh-media-${key}`,
                JSON.stringify(value)
            );

            return true;

        } catch {
            return false;
        }
    }
};

function getStoredList(key) {
    const value = storage.get(key, []);

    if (!Array.isArray(value)) {
        return [];
    }

    return [...new Set(value)].filter((id) =>
        allArticles.some((item) => item.id === id)
    );
}

let bookmarks = getStoredList("bookmarks");

let readingHistory = getStoredList("history");

let toastTimer;

let currentModal = "";


/* =====================================
   БИЛДИРИШНОМА
===================================== */

function showToast(message) {
    const toast = $("#toast");

    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.hidden = false;

    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 2800);
}


/* =====================================
   МОДАЛ ОЙНА
===================================== */

function openModal(title, mode = "info") {
    const modal = $("#infoModal");

    currentModal = mode;

    $("#modalTitle").textContent = title;
    $("#modalContent").replaceChildren();

    modal.setAttribute("aria-labelledby", "modalTitle");

    if (!modal.open) {
        modal.showModal();
    }

    return $("#modalContent");
}

function showInformation(title, message) {
    const content = openModal(title);

    const paragraph = document.createElement("p");

    paragraph.textContent = message;

    content.append(paragraph);
}

$("#closeModal").addEventListener("click", () => {
    $("#infoModal").close();
});

$("#infoModal").addEventListener("close", () => {
    currentModal = "";
});


/* =====================================
   КУНДУЗГИ ВА ТУНГИ РЕЖИМ
===================================== */

const themeButton = $("#themeButton");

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

    const themeColor = $(
        'meta[name="theme-color"]'
    );

    themeColor.setAttribute(
        "content",
        isDark ? "#152723" : "#17594E"
    );

    themeButton.innerHTML = isDark
        ? `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4"/>
                <path
                    d="M12 2V5M12 19V22
                       M2 12H5M19 12H22
                       M5 5L7 7M17 17L19 19
                       M5 19L7 17M17 7L19 5"
                />
            </svg>
        `
        : `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M20 14A9 9 0 0 1 10 4
                       A9 9 0 1 0 20 14Z"
                />
            </svg>
        `;
}

applyTheme(storage.get("theme", "light"));

themeButton.addEventListener("click", () => {
    const theme = document.body.classList.contains(
        "dark-theme"
    )
        ? "light"
        : "dark";

    applyTheme(theme);

    storage.set("theme", theme);
});


/* =====================================
   МИЛОДИЙ ВА ҲИЖРИЙ САНА
===================================== */

const timeZone = "Asia/Tashkent";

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
                timeZone,
                day: "numeric",
                month: "numeric",
                year: "numeric"
            }
        );

        if (
            formatter.resolvedOptions().calendar
            !== "islamic-civil"
        ) {
            return null;
        }

        const parts = formatter.formatToParts(date);

        const getPart = (type) =>
            parts.find((part) => part.type === type)?.value;

        const day = Number(getPart("day"));
        const month = Number(getPart("month"));
        const year = Number(getPart("year"));

        if (
            !day ||
            !hijriMonths[month - 1] ||
            !year
        ) {
            return null;
        }

        return `${day} ${hijriMonths[month - 1]}, ${year}`;

    } catch {
        return null;
    }
}

function updateDates() {
    const now = new Date();

    const gregorian = new Intl.DateTimeFormat(
        "uz-Cyrl-UZ",
        {
            timeZone,
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    ).format(now);

    $("#currentDate").textContent = gregorian;

    $("#currentYear").textContent =
        new Intl.DateTimeFormat("en", {
            timeZone,
            year: "numeric"
        }).format(now);

    const hijriDate = getHijriDate(now);

    $("#hijriDate").textContent = hijriDate
        ? `Тахминий: ${hijriDate}`
        : "Сана аниқланмади";
}

updateDates();

setInterval(updateDates, 60000);

$("#calendarButton").addEventListener("click", () => {
    const hijriDate = getHijriDate(new Date());

    const content = openModal("Ҳижрий тақвим");

    const dateElement = document.createElement("strong");

    dateElement.textContent =
        hijriDate || "Сана аниқланмади";

    const note = document.createElement("p");

    note.textContent =
        "Сана ҳисобий ҳижрий тақвим асосида кўрсатилган. "
        + "Ой кўриниши ва расмий диний идора эълонига "
        + "мувофиқ фарқ қилиши мумкин.";

    content.append(dateElement, note);
});


/* =====================================
   ШАҲАР ВА НАМОЗ ВАҚТЛАРИ
===================================== */

const citySelect = $("#citySelect");

const savedCity = storage.get("city", "Хонобод");

const cityExists = [...citySelect.options].some(
    (option) => option.value === savedCity
);

if (cityExists) {
    citySelect.value = savedCity;
}

function resetPrayerTimes() {
    const prayerIds = [
        "jumaTime",
        "fajrTime",
        "dhuhrTime",
        "asrTime",
        "maghribTime",
        "ishaTime"
    ];

    prayerIds.forEach((id) => {
        document.getElementById(id).textContent = "—:—";
    });

    $("#prayerStatus").textContent =
        `${citySelect.value} учун тасдиқланган намоз `
        + "вақтлари ҳали уланмаган.";
}

citySelect.addEventListener("change", () => {
    storage.set("city", citySelect.value);

    resetPrayerTimes();

    showToast(`${citySelect.value} танланди`);
});

resetPrayerTimes();


/* =====================================
   МАҚОЛА КАРТОЧКАЛАРИ
===================================== */

function createArticleCard(article) {
    const card = document.createElement("article");

    card.className = "article-card";

    const openButton = document.createElement("button");

    openButton.type = "button";
    openButton.className = "article-open";

    const icon = document.createElement("span");

    icon.className = article.type === "news"
        ? "article-icon news-icon"
        : "article-icon";

    icon.textContent = article.type === "news"
        ? "▤"
        : "☷";

    icon.setAttribute("aria-hidden", "true");

    const information = document.createElement("span");

    information.className = "article-information";

    const title = document.createElement("span");

    title.className = "article-title";
    title.textContent = article.title;

    const category = document.createElement("span");

    category.className = "article-category";
    category.textContent = article.category;

    information.append(title, category);

    openButton.append(icon, information);

    openButton.addEventListener("click", () => {
        openArticle(article);
    });

    const saveButton = document.createElement("button");

    saveButton.type = "button";
    saveButton.className = "save-button";
    saveButton.dataset.id = article.id;

    saveButton.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3H18V21L12 17L6 21Z"/>
        </svg>
    `;

    setBookmarkButtonState(saveButton, article);

    saveButton.addEventListener("click", () => {
        toggleBookmark(article.id);
    });

    card.append(openButton, saveButton);

    return card;
}

function renderArticles(container, articles) {
    container.replaceChildren();

    const fragment = document.createDocumentFragment();

    articles.forEach((article) => {
        fragment.append(createArticleCard(article));
    });

    container.append(fragment);
}

function openArticle(article) {
    addToHistory(article.id);

    const content = openModal(article.title);

    const category = document.createElement("strong");

    category.textContent = article.category;

    const description = document.createElement("p");

    description.textContent =
        article.type === "fatwa"
            ? "Бу намунавий савол. Расмий фатво матни ҳали уланмаган."
            : "Бу намунавий мавзу. Расмий янгиликлар ҳали уланмаган.";

    const sourceLink = document.createElement("a");

    sourceLink.href = article.url;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";

    sourceLink.textContent =
        `${article.source} бош саҳифасига ўтиш ↗`;

    content.append(
        category,
        description,
        sourceLink
    );
}


/* =====================================
   САРАЛАНГАНЛАР
===================================== */

function setBookmarkButtonState(button, article) {
    const isSaved = bookmarks.includes(article.id);

    button.classList.toggle("saved", isSaved);

    button.setAttribute(
        "aria-pressed",
        String(isSaved)
    );

    button.setAttribute(
        "aria-label",
        isSaved
            ? `${article.title} — сараланганлардан олиб ташлаш`
            : `${article.title} — сараланганларга қўшиш`
    );
}

function updateBookmarkUI() {
    const count = $("#bookmarkCount");

    count.textContent = String(bookmarks.length);

    count.hidden = bookmarks.length === 0;

    $$(".save-button").forEach((button) => {
        const article = allArticles.find(
            (item) => item.id === button.dataset.id
        );

        if (article) {
            setBookmarkButtonState(button, article);
        }
    });
}

function toggleBookmark(id) {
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
        showToast("Ўзгариш фақат жорий сеансда сақланди");
        return;
    }

    showToast(
        exists
            ? "Сараланганлардан олиб ташланди"
            : "Сараланганларга қўшилди"
    );
}

function findArticlesByIds(ids) {
    return ids
        .map((id) =>
            allArticles.find((item) => item.id === id)
        )
        .filter(Boolean);
}

function showBookmarks() {
    const content = openModal(
        "Сараланганлар",
        "bookmarks"
    );

    const savedArticles = findArticlesByIds(bookmarks);

    if (savedArticles.length === 0) {
        const message = document.createElement("p");

        message.textContent =
            "Ҳозирча сақланган материаллар мавжуд эмас.";

        content.append(message);

        return;
    }

    renderArticles(content, savedArticles);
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
   ЎҚИШ ТАРИХИ
===================================== */

function addToHistory(id) {
    readingHistory = readingHistory.filter(
        (itemId) => itemId !== id
    );

    readingHistory.unshift(id);

    readingHistory = readingHistory.slice(0, 50);

    storage.set("history", readingHistory);
}

function showHistory() {
    const content = openModal(
        "Ўқиш тарихи",
        "history"
    );

    const articles = findArticlesByIds(readingHistory);

    if (articles.length === 0) {
        const message = document.createElement("p");

        message.textContent =
            "Ҳозирча ўқиш тарихи бўш.";

        content.append(message);

        return;
    }

    renderArticles(content, articles);
}

$("#historyButton").addEventListener(
    "click",
    showHistory
);


/* =====================================
   ҚИДИРУВ
===================================== */

const searchPanel = $("#searchPanel");
const searchInput = $("#searchInput");
const searchResults = $("#searchResults");

function openSearch() {
    searchPanel.hidden = false;

    closeMobileMenu();

    searchInput.focus();
}

function closeSearch() {
    searchPanel.hidden = true;

    searchInput.value = "";

    searchResults.replaceChildren();

    $("#searchButton").focus();
}

$("#searchButton").addEventListener("click", () => {
    if (searchPanel.hidden) {
        openSearch();
    } else {
        closeSearch();
    }
});

$("#closeSearch").addEventListener(
    "click",
    closeSearch
);

function normalizeText(text) {
    return text
        .normalize("NFC")
        .toLocaleLowerCase("uz-Cyrl-UZ")
        .trim();
}

searchInput.addEventListener("input", () => {
    const query = normalizeText(searchInput.value);

    searchResults.replaceChildren();

    if (!query) {
        return;
    }

    const results = allArticles.filter((article) => {
        const searchableText = normalizeText(
            `${article.title} ${article.category} `
            + `${article.source}`
        );

        return searchableText.includes(query);
    });

    if (results.length === 0) {
        const message = document.createElement("p");

        message.textContent = "Ҳеч нарса топилмади.";

        searchResults.append(message);

        return;
    }

    renderArticles(searchResults, results);
});


/* =====================================
   МОБИЛ МЕНЮ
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

menuButton.addEventListener("click", () => {
    const willOpen = mobileMenu.hidden;

    mobileMenu.hidden = !willOpen;

    menuButton.setAttribute(
        "aria-expanded",
        String(willOpen)
    );

    if (willOpen) {
        searchPanel.hidden = true;
    }
});

$$("#mobileMenu a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
    if (
        event.key !== "Escape" ||
        $("#infoModal").open
    ) {
        return;
    }

    if (!searchPanel.hidden) {
        closeSearch();
    }

    closeMobileMenu();
});


/* =====================================
   ФАОЛ НАВИГАЦИЯ
===================================== */

function updateActiveNavigation() {
    const currentHash = window.location.hash || "#home";

    $$(".nav-link, .bottom-link").forEach((link) => {
        const isActive =
            link.getAttribute("href") === currentHash;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute(
                "aria-current",
                "location"
            );
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener(
    "hashchange",
    updateActiveNavigation
);

updateActiveNavigation();


/* =====================================
   ҚУРЪОНИ КАРИМ
===================================== */

$("#readQuran").addEventListener("click", () => {
    showInformation(
        "Қуръони Карим",
        "Қуръон мутолааси бўлими кейинги босқичда "
        + "текширилган арабча матнлар билан уланади."
    );
});


/* =====================================
   ҚИБЛА ЙЎНАЛИШИ
===================================== */

$("#qiblaButton").addEventListener("click", () => {
    showInformation(
        "Қибла йўналиши",
        "Жойлашувни аниқлаш ва қибла йўналишини "
        + "ҳисоблаш хизмати кейинги босқичда уланади."
    );
});


/* =====================================
   ДАСТУРНИ ИШГА ТУШИРИШ
===================================== */

function initializeApp() {
    renderArticles($("#fatwaList"), fatwas);

    renderArticles($("#newsList"), news);

    updateBookmarkUI();
}

initializeApp();
