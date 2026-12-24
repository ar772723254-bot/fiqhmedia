"use strict";

/* =========================================
   FIQH MEDIA EDUCATION
   ҚУРЪОНИ КАРИМ
   МУСҲАФ КЎРИНИШИ
   READER.JS VERSION 3.0
========================================= */

(() => {

    /* =====================================
       01. АСОСИЙ СОЗЛАМАЛАР
    ===================================== */

    const STORAGE_PREFIX = "fm-reader-";

    const DEFAULT_FONT_SIZE = 36;

    const MIN_FONT_SIZE = 24;

    const MAX_FONT_SIZE = 64;

    const FONT_STEP = 2;


    /* =====================================
       02. СУРАЛАР НОМИ
    ===================================== */

    const surahNames = [

        "Фотиҳа",
        "Бақара",
        "Оли Имрон",
        "Нисо",
        "Моида",
        "Анъом",
        "Аъроф",
        "Анфол",
        "Тавба",
        "Юнус",

        "Ҳуд",
        "Юсуф",
        "Раъд",
        "Иброҳим",
        "Ҳижр",
        "Наҳл",
        "Исро",
        "Каҳф",
        "Марям",
        "Тоҳа",

        "Анбиё",
        "Ҳаж",
        "Мўминун",
        "Нур",
        "Фурқон",
        "Шуаро",
        "Намл",
        "Қасас",
        "Анкабут",
        "Рум",

        "Луқмон",
        "Сажда",
        "Аҳзоб",
        "Саба",
        "Фотир",
        "Ёсин",
        "Соффот",
        "Сод",
        "Зумар",
        "Ғофир",

        "Фуссилат",
        "Шўро",
        "Зухруф",
        "Духон",
        "Жосия",
        "Аҳқоф",
        "Муҳаммад",
        "Фатҳ",
        "Ҳужурот",
        "Қоф",

        "Зориёт",
        "Тур",
        "Нажм",
        "Қамар",
        "Раҳмон",
        "Воқеа",
        "Ҳадид",
        "Мужодала",
        "Ҳашр",
        "Мумтаҳана",

        "Саф",
        "Жума",
        "Мунофиқун",
        "Тағобун",
        "Талоқ",
        "Таҳрим",
        "Мулк",
        "Қалам",
        "Ҳоққа",
        "Маориж",

        "Нуҳ",
        "Жин",
        "Муззаммил",
        "Муддассир",
        "Қиёмат",
        "Инсон",
        "Мурсалот",
        "Набаъ",
        "Нозиот",
        "Абаса",

        "Таквир",
        "Инфитор",
        "Мутаффифин",
        "Иншиқоқ",
        "Буруж",
        "Ториқ",
        "Аъло",
        "Ғошия",
        "Фажр",
        "Балад",

        "Шамс",
        "Лайл",
        "Зуҳо",
        "Шарҳ",
        "Тийн",
        "Алақ",
        "Қадр",
        "Баййина",
        "Залзала",
        "Одиёт",

        "Қориа",
        "Такосур",
        "Аср",
        "Ҳумаза",
        "Фил",
        "Қурайш",
        "Моъун",
        "Кавсар",
        "Кофирун",
        "Наср",

        "Масад",
        "Ихлос",
        "Фалақ",
        "Нос"

    ];


    /* =====================================
       03. СУРАЛАРДАГИ ОЯТЛАР СОНИ
    ===================================== */

    const ayahCounts = [

        7, 286, 200, 176, 120,
        165, 206, 75, 129, 109,

        123, 111, 43, 52, 99,
        128, 111, 110, 98, 135,

        112, 78, 118, 64, 77,
        227, 93, 88, 69, 60,

        34, 30, 73, 54, 45,
        83, 182, 88, 75, 85,

        54, 53, 89, 59, 37,
        35, 38, 29, 18, 45,

        60, 49, 62, 55, 78,
        96, 29, 22, 24, 13,

        14, 11, 11, 18, 12,
        12, 30, 52, 52, 44,

        28, 28, 20, 56, 40,
        31, 50, 40, 46, 42,

        29, 19, 36, 25, 22,
        17, 19, 26, 30, 20,

        15, 21, 11, 8, 8,
        19, 5, 8, 8, 11,

        11, 8, 3, 9, 5,
        4, 7, 3, 6, 3,

        5, 4, 5, 6

    ];


    /* =====================================
       04. ЎТТИЗ ПОРА БОШЛАНИШИ
    ===================================== */

    const juzStarts = [

        [1, 1],
        [2, 142],
        [2, 253],
        [3, 93],
        [4, 24],

        [4, 148],
        [5, 82],
        [6, 111],
        [7, 88],
        [8, 41],

        [9, 93],
        [11, 6],
        [12, 53],
        [15, 1],
        [17, 1],

        [18, 75],
        [21, 1],
        [23, 1],
        [25, 21],
        [27, 56],

        [29, 46],
        [33, 31],
        [36, 28],
        [39, 32],
        [41, 47],

        [46, 1],
        [51, 31],
        [58, 1],
        [67, 1],
        [78, 1]

    ];


    /* =====================================
       05. БРАУЗЕР ХОТИРАСИ
    ===================================== */

    function getStorage(key, fallback) {

        try {

            const value = localStorage.getItem(

                STORAGE_PREFIX + key

            );

            if (value === null) {

                return fallback;

            }

            return JSON.parse(value) ?? fallback;

        } catch {

            return fallback;

        }

    }


    function saveStorage(key, value) {

        try {

            localStorage.setItem(

                STORAGE_PREFIX + key,

                JSON.stringify(value)

            );

            return true;

        } catch {

            return false;

        }

    }


    /* =====================================
       06. ОЯТ РАҚАМИНИ ТЕКШИРИШ
    ===================================== */

    function isValidReference(surah, ayah) {

        return (

            Number.isInteger(surah) &&

            Number.isInteger(ayah) &&

            surah >= 1 &&

            surah <= 114 &&

            ayah >= 1 &&

            ayah <= ayahCounts[surah - 1]

        );

    }


    function parseReference(reference) {

        if (typeof reference !== "string") {

            return null;

        }

        if (!/^\d+:\d+$/.test(reference)) {

            return null;

        }

        const parts = reference.split(":");

        const surah = Number(parts[0]);

        const ayah = Number(parts[1]);

        if (!isValidReference(surah, ayah)) {

            return null;

        }

        return {

            surah,

            ayah

        };

    }


    /* =====================================
       07. МУТОЛАА ҲОЛАТИ
    ===================================== */

    let currentSurah = 1;

    let currentAyah = 1;

    let currentRows = [];

    /*
       Ҳар сафар асосий режим
       фақат арабча бўлади.
    */

    let readingMode = "arabic";

    let selectedAyah = null;

    let messageTimer = null;

    let renderVersion = 0;


    let fontSize = Number(

        getStorage(

            "size",

            DEFAULT_FONT_SIZE

        )

    );


    if (!Number.isFinite(fontSize)) {

        fontSize = DEFAULT_FONT_SIZE;

    }


    fontSize = Math.max(

        MIN_FONT_SIZE,

        Math.min(MAX_FONT_SIZE, fontSize)

    );


    let lastRead = getStorage(

        "last",

        "1:1"

    );


    if (!parseReference(lastRead)) {

        lastRead = "1:1";

    }


    const savedMarks = getStorage(

        "marks",

        []

    );


    const bookmarks = new Set(

        Array.isArray(savedMarks)

            ? savedMarks.filter(

                (item) => parseReference(item)

            )

            : []

    );


    /* =====================================
       08. АРАБЧА РАҚАМЛАР
    ===================================== */

    function toArabicNumber(number) {

        const digits = [

            "٠", "١", "٢", "٣", "٤",

            "٥", "٦", "٧", "٨", "٩"

        ];

        return String(number).replace(

            /\d/g,

            (digit) => digits[Number(digit)]

        );

    }


    /* =====================================
       09. ҚУРЪОН МАЪЛУМОТЛАРИ
    ===================================== */

    function getQuranData() {

        if (Array.isArray(window.QURAN_DATA)) {

            return window.QURAN_DATA;

        }

        if (Array.isArray(window.verses)) {

            return window.verses;

        }

        if (typeof verses !== "undefined") {

            if (Array.isArray(verses)) {

                return verses;

            }

        }

        return null;

    }


    function validateSurah(rows, surahNumber) {

        if (!Array.isArray(rows)) {

            return false;

        }

        if (

            rows.length !==

            ayahCounts[surahNumber - 1]

        ) {

            return false;

        }

        for (const row of rows) {

            if (!Array.isArray(row)) {

                return false;

            }

            if (

                typeof row[0] !== "string" ||

                row[0].trim() === ""

            ) {

                return false;

            }

            if (

                typeof row[1] !== "string" ||

                row[1].trim() === ""

            ) {

                return false;

            }

            if (

                row[2] != null &&

                typeof row[2] !== "string"

            ) {

                return false;

            }

        }

        return true;

    }


    /* =====================================
       10. МУТОЛАА ОЙНАСИ
    ===================================== */

    if (document.getElementById("qr")) {

        return;

    }


    const reader = document.createElement(

        "dialog"

    );


    reader.id = "qr";

    reader.className = "quran-reader-v3";

    reader.setAttribute(

        "aria-label",

        "Қуръони Карим мутолааси"

    );


    reader.innerHTML = `

        <header class="qr-header">

            <select
                id="qrSurahSelect"
                aria-label="Сурани танланг"
            ></select>

            <input
                type="number"
                id="qrAyahInput"
                min="1"
                max="7"
                step="1"
                value="1"
                required
                inputmode="numeric"
                aria-label="Оят рақами"
            >

            <button
                type="button"
                id="qrGoButton"
            >
                Ўтиш
            </button>

            <button
                type="button"
                id="qrCloseButton"
                aria-label="Қуръон ойнасини ёпиш"
                title="Ёпиш"
            >
                ×
            </button>

        </header>


        <aside class="qr-controls">

            <select
                id="qrJuzSelect"
                aria-label="Порани танланг"
            ></select>

            <button
                type="button"
                id="qrFontMinus"
                aria-label="Ҳарфларни кичрайтириш"
            >
                А−
            </button>

            <button
                type="button"
                id="qrFontPlus"
                aria-label="Ҳарфларни катталаштириш"
            >
                А+
            </button>

            <button
                type="button"
                id="qrFontReset"
                aria-label="Ҳарф ўлчамини тиклаш"
            >
                ↺
            </button>

            <button
                type="button"
                id="qrBookmarks"
                aria-expanded="false"
            >
                ☆ Хатчўплар
            </button>

            <button
                type="button"
                id="qrResume"
            >
                Давом эттириш
            </button>


            <div class="qr-reading-modes">

                <button
                    type="button"
                    id="qrArabicMode"
                    class="qr-mode-button active"
                    aria-pressed="true"
                >
                    Фақат арабча
                </button>

                <button
                    type="button"
                    id="qrTranslation"
                    class="qr-mode-button"
                    aria-pressed="false"
                >
                    Арабча + таржима
                </button>

            </div>


            <p id="qrSurahInfo"></p>


            <p class="qr-help">

                Таржимани кўриш учун керакли
                оят устига босинг.

            </p>


            <p id="qrSource">

                Манба:

                <a
                    href="https://quranenc.com/"
                    id="qrSourceLink"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    QuranEnc.com
                </a>

                · Алоуддин Мансур таржимаси
                · 1.0.1

            </p>


            <div
                id="qrMessage"
                role="status"
                aria-live="polite"
            ></div>


            <div
                id="qrBookmarkList"
                role="status"
                aria-live="polite"
                hidden
            ></div>

        </aside>


        <div class="qr-main-layout">

            <section
                id="qrVerseList"
                aria-label="Қуръон оятлари"
            ></section>

        </div>


        <aside id="qrBottomNavigation">

            <button
                type="button"
                id="qrPreviousSurah"
            >
                ← Олдинги сура
            </button>

            <button
                type="button"
                id="qrTopButton"
            >
                ↑ Юқорига
            </button>

            <button
                type="button"
                id="qrNextSurah"
            >
                Кейинги сура →
            </button>

        </aside>

    `;


    document.body.append(reader);


    /* =====================================
       11. АЛОҲИДА ТАРЖИМА ОЙНАСИ
    ===================================== */

    const translationPanel = document.createElement(

        "dialog"

    );

    translationPanel.id = "qrTranslationPanel";

    translationPanel.className =

        "qr-translation-panel";


    translationPanel.setAttribute(

        "aria-labelledby",

        "qrTranslationTitle"

    );


    translationPanel.innerHTML = `

        <div class="qr-panel-header">

            <h3 id="qrTranslationTitle">

                Оят таржимаси

            </h3>

            <button
                type="button"
                id="qrPanelClose"
                aria-label="Таржимани ёпиш"
            >
                ×
            </button>

        </div>


        <div class="qr-panel-content">

            <div class="qr-panel-ornament">
                ۞
            </div>

            <p
                id="qrPanelArabic"
                lang="ar"
                dir="rtl"
            ></p>


            <div class="qr-panel-divider"></div>


            <h4>
                Маънолар таржимаси
            </h4>


            <p
                id="qrPanelTranslation"
                lang="uz-Cyrl"
                dir="ltr"
            ></p>


            <details
                id="qrPanelNotes"
                hidden
            >

                <summary>
                    Изоҳ
                </summary>

                <p id="qrPanelFootnotes"></p>

            </details>


            <div class="qr-panel-source">

                <p>
                    Алоуддин Мансур таржимаси
                </p>

                <a
                    id="qrPanelSourceLink"
                    href="https://quranenc.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    QuranEnc.com · 1.0.1 ↗
                </a>

            </div>


            <div class="qr-panel-actions">

                <button
                    type="button"
                    id="qrPanelSave"
                >
                    ☆ Сақлаш
                </button>


                <button
                    type="button"
                    id="qrPanelStop"
                >
                    Шу ерда тўхтадим
                </button>

            </div>


            <div class="qr-panel-navigation">

                <button
                    type="button"
                    id="qrPanelPrevious"
                >
                    ← Олдинги оят
                </button>

                <button
                    type="button"
                    id="qrPanelNext"
                >
                    Кейинги оят →
                </button>

            </div>


            <p
                id="qrPanelMessage"
                role="status"
                aria-live="polite"
            ></p>

        </div>

    `;


    document.body.append(translationPanel);


    /* =====================================
       12. БОШҚАРУВ ЭЛЕМЕНТЛАРИ
    ===================================== */

    const get = (id) => {

        return document.getElementById(id);

    };


    const surahSelect = get("qrSurahSelect");

    const ayahInput = get("qrAyahInput");

    const juzSelect = get("qrJuzSelect");

    const goButton = get("qrGoButton");

    const closeButton = get("qrCloseButton");

    const fontMinus = get("qrFontMinus");

    const fontPlus = get("qrFontPlus");

    const fontReset = get("qrFontReset");

    const bookmarksButton = get("qrBookmarks");

    const resumeButton = get("qrResume");

    const arabicModeButton = get("qrArabicMode");

    const translationButton = get("qrTranslation");

    const surahInfo = get("qrSurahInfo");

    const sourceLink = get("qrSourceLink");

    const messageBox = get("qrMessage");

    const bookmarkList = get("qrBookmarkList");

    const verseList = get("qrVerseList");

    const previousButton = get("qrPreviousSurah");

    const nextButton = get("qrNextSurah");

    const topButton = get("qrTopButton");


    /* ТАРЖИМА ПАНЕЛИ */

    const panelTitle = get("qrTranslationTitle");

    const panelArabic = get("qrPanelArabic");

    const panelTranslation = get("qrPanelTranslation");

    const panelNotes = get("qrPanelNotes");

    const panelFootnotes = get("qrPanelFootnotes");

    const panelSave = get("qrPanelSave");

    const panelStop = get("qrPanelStop");

    const panelClose = get("qrPanelClose");

    const panelPrevious = get("qrPanelPrevious");

    const panelNext = get("qrPanelNext");

    const panelSource = get("qrPanelSourceLink");

    const panelMessage = get("qrPanelMessage");


    /* =====================================
       13. ЁРДАМЧИ ЭЛЕМЕНТЛАР
    ===================================== */

    function createElement(

        tag,

        text = "",

        className = ""

    ) {

        const element = document.createElement(

            tag

        );

        element.textContent = text;

        if (className) {

            element.className = className;

        }

        return element;

    }


    function createButton(

        text,

        className = ""

    ) {

        const button = createElement(

            "button",

            text,

            className

        );

        button.type = "button";

        return button;

    }


    /* =====================================
       14. СУРАЛАР РЎЙХАТИ
    ===================================== */

    function populateSurahs() {

        surahSelect.replaceChildren();

        surahNames.forEach((name, index) => {

            const option = document.createElement(

                "option"

            );

            option.value = String(index + 1);

            option.textContent =

                (index + 1) +

                ". " +

                name;

            surahSelect.append(option);

        });

    }


    /* =====================================
       15. ПОРА РЎЙХАТИ
    ===================================== */

    function populateJuz() {

        juzSelect.replaceChildren();

        const placeholder = createElement(

            "option",

            "Пора"

        );

        placeholder.value = "";

        juzSelect.append(placeholder);


        juzStarts.forEach((item, index) => {

            const option = document.createElement(

                "option"

            );

            option.value = String(index + 1);

            option.textContent =

                (index + 1) +

                "-пора";

            juzSelect.append(option);

        });

    }


    /* =====================================
       16. ПОРА РАҚАМИНИ АНИҚЛАШ
    ===================================== */

    function getJuzNumber(surah, ayah) {

        let result = 1;

        juzStarts.forEach((item, index) => {

            const startSurah = item[0];

            const startAyah = item[1];

            if (

                surah > startSurah ||

                (

                    surah === startSurah &&

                    ayah >= startAyah

                )

            ) {

                result = index + 1;

            }

        });

        return result;

    }


    /* =====================================
       17. БИЛДИРИШНОМА
    ===================================== */

    function showMessage(

        message,

        permanent = false

    ) {

        clearTimeout(messageTimer);

        messageBox.textContent = message;

        if (!permanent) {

            messageTimer = setTimeout(() => {

                messageBox.textContent = "";

            }, 3500);

        }

    }


    function clearMessage() {

        clearTimeout(messageTimer);

        messageBox.textContent = "";

    }


    /* =====================================
       18. ҲАРФ ЎЛЧАМИ
    ===================================== */

    function applyFontSize() {

        reader.style.setProperty(

            "--arab",

            fontSize + "px"

        );

        translationPanel.style.setProperty(

            "--arab",

            fontSize + "px"

        );

        fontMinus.disabled =

            fontSize <= MIN_FONT_SIZE;

        fontPlus.disabled =

            fontSize >= MAX_FONT_SIZE;


        fontMinus.title =

            "Кичрайтириш · " +

            fontSize +

            " px";


        fontPlus.title =

            "Катталаштириш · " +

            fontSize +

            " px";

    }


    function changeFontSize(amount) {

        fontSize = Math.max(

            MIN_FONT_SIZE,

            Math.min(

                MAX_FONT_SIZE,

                fontSize + amount

            )

        );

        applyFontSize();

        saveStorage("size", fontSize);

        showMessage(

            "Ҳарф ўлчами " +

            fontSize +

            " пиксел"

        );

    }


    fontMinus.addEventListener("click", () => {

        changeFontSize(-FONT_STEP);

    });


    fontPlus.addEventListener("click", () => {

        changeFontSize(FONT_STEP);

    });


    fontReset.addEventListener("click", () => {

        fontSize = DEFAULT_FONT_SIZE;

        applyFontSize();

        saveStorage("size", fontSize);

        showMessage(

            "Ҳарф ўлчами тикланди."

        );

    });


    /* =====================================
       19. ЎҚИШ РЕЖИМИ
    ===================================== */

    function updateModeButtons() {

        const arabicOnly =

            readingMode === "arabic";


        arabicModeButton.classList.toggle(

            "active",

            arabicOnly

        );


        translationButton.classList.toggle(

            "active",

            !arabicOnly

        );


        arabicModeButton.setAttribute(

            "aria-pressed",

            String(arabicOnly)

        );


        translationButton.setAttribute(

            "aria-pressed",

            String(!arabicOnly)

        );


        reader.classList.toggle(

            "qr-arabic-only",

            arabicOnly

        );


        reader.classList.toggle(

            "qr-with-translation",

            !arabicOnly

        );

    }


    function setReadingMode(mode) {

        if (

            mode !== "arabic" &&

            mode !== "translation"

        ) {

            return;

        }

        readingMode = mode;

        updateModeButtons();

        readSurah(

            currentSurah,

            currentAyah

        );

    }


    arabicModeButton.addEventListener(

        "click",

        () => {

            setReadingMode("arabic");

        }

    );


    translationButton.addEventListener(

        "click",

        () => {

            setReadingMode("translation");

        }

    );


    /* =====================================
       20. ХАТЧЎПЛАР
    ===================================== */

    function updateBookmarkCount() {

        bookmarksButton.textContent =

            bookmarks.size > 0

                ? "★ Хатчўплар (" +

                  bookmarks.size +

                  ")"

                : "☆ Хатчўплар";

    }


    function toggleBookmark(reference) {

        if (!parseReference(reference)) {

            return;

        }

        const alreadySaved = bookmarks.has(

            reference

        );


        if (alreadySaved) {

            bookmarks.delete(reference);

        } else {

            bookmarks.add(reference);

        }


        const saved = saveStorage(

            "marks",

            [...bookmarks]

        );


        updateBookmarkCount();

        updateVerseAppearance();

        updatePanelButtons();


        if (!bookmarkList.hidden) {

            renderBookmarks();

        }


        const text = !saved

            ? "Ўзгариш фақат жорий сеансда сақланди."

            : alreadySaved

                ? "Оят хатчўпдан олиб ташланди."

                : "Оят хатчўпга сақланди.";


        if (translationPanel.open) {

            panelMessage.textContent = text;

        } else {

            showMessage(text);

        }

    }


    /* =====================================
       21. ОХИРГИ МУТОЛАА ЖОЙИ
    ===================================== */

    function saveLastRead(reference) {

        if (!parseReference(reference)) {

            return;

        }

        lastRead = reference;

        const saved = saveStorage(

            "last",

            reference

        );

        updateResumeButton();

        updatePanelButtons();

        updateVerseAppearance();


        const text = saved

            ? "Мутолаа жойи сақланди."

            : "Фақат жорий сеансда сақланди.";


        if (translationPanel.open) {

            panelMessage.textContent = text;

        } else {

            showMessage(text);

        }

    }


    function updateResumeButton() {

        const parsed = parseReference(lastRead);

        if (!parsed) {

            return;

        }

        resumeButton.textContent =

            "Давом · " +

            parsed.surah +

            ":" +

            parsed.ayah;


        resumeButton.title =

            surahNames[parsed.surah - 1] +

            " сураси, " +

            parsed.ayah +

            "-оят";

    }


    resumeButton.addEventListener(

        "click",

        () => {

            const parsed = parseReference(

                lastRead

            );

            if (parsed) {

                readSurah(

                    parsed.surah,

                    parsed.ayah

                );

            }

        }

    );


    /* =====================================
       22. ХАТЧЎПЛАР РЎЙХАТИ
    ===================================== */

    function renderBookmarks() {

        bookmarkList.replaceChildren();


        if (bookmarks.size === 0) {

            bookmarkList.textContent =

                "Ҳозирча сақланган оятлар йўқ.";

            return;

        }


        const sorted = [...bookmarks].sort(

            (a, b) => {

                const first = parseReference(a);

                const second = parseReference(b);

                return (

                    first.surah - second.surah ||

                    first.ayah - second.ayah

                );

            }

        );


        sorted.forEach((reference) => {

            const item = parseReference(

                reference

            );

            if (!item) {

                return;

            }


            const button = createButton(

                surahNames[item.surah - 1] +

                " · " +

                item.ayah +

                "-оят"

            );


            button.addEventListener(

                "click",

                () => {

                    bookmarkList.hidden = true;

                    bookmarksButton.setAttribute(

                        "aria-expanded",

                        "false"

                    );

                    readSurah(

                        item.surah,

                        item.ayah

                    );

                }

            );


            bookmarkList.append(button);

        });

    }


    bookmarksButton.addEventListener(

        "click",

        () => {

            const willOpen = bookmarkList.hidden;

            bookmarkList.hidden = !willOpen;

            bookmarksButton.setAttribute(

                "aria-expanded",

                String(willOpen)

            );

            if (willOpen) {

                renderBookmarks();

            }

        }

    );


    /* =====================================
       23. ОЯТЛАРНИНГ КЎРИНИШИ
    ===================================== */

    function updateVerseAppearance() {

        const elements = verseList.querySelectorAll(

            "[data-reference]"

        );


        elements.forEach((element) => {

            const reference =

                element.dataset.reference;


            const isSaved = bookmarks.has(

                reference

            );


            const isLast =

                reference === lastRead;


            element.classList.toggle(

                "qr-bookmarked",

                isSaved

            );


            element.classList.toggle(

                "qr-last-read",

                isLast

            );


            if (

                element.classList.contains(

                    "qr-save-button"

                )

            ) {

                element.textContent = isSaved

                    ? "★ Сақланган"

                    : "☆ Сақлаш";

                element.setAttribute(

                    "aria-pressed",

                    String(isSaved)

                );

            }


            if (

                element.classList.contains(

                    "qr-stop-button"

                )

            ) {

                element.textContent = isLast

                    ? "✓ Ўқиш белгиси"

                    : "Шу ерда тўхтадим";

                element.setAttribute(

                    "aria-pressed",

                    String(isLast)

                );

            }

        });

    }


    /* =====================================
       24. ТАРЖИМА ПАНЕЛИ ТУГМАЛАРИ
    ===================================== */

    function updatePanelButtons() {

        if (selectedAyah === null) {

            return;

        }


        const reference =

            currentSurah +

            ":" +

            selectedAyah;


        const isSaved = bookmarks.has(

            reference

        );


        panelSave.textContent = isSaved

            ? "★ Сақланган"

            : "☆ Сақлаш";


        panelSave.setAttribute(

            "aria-pressed",

            String(isSaved)

        );


        panelStop.textContent =

            reference === lastRead

                ? "✓ Ўқиш жойи сақланган"

                : "Шу ерда тўхтадим";


        panelPrevious.disabled =

            selectedAyah <= 1;


        panelNext.disabled =

            selectedAyah >= currentRows.length;

    }


    /* =====================================
       25. БИТТА ОЯТ ТАРЖИМАСИНИ ОЧИШ
    ===================================== */

    function openAyahTranslation(ayahNumber) {

        if (

            !isValidReference(

                currentSurah,

                ayahNumber

            )

        ) {

            return;

        }


        const row = currentRows[

            ayahNumber - 1

        ];


        if (!row) {

            return;

        }


        selectedAyah = ayahNumber;

        currentAyah = ayahNumber;


        const reference =

            currentSurah +

            ":" +

            ayahNumber;


        panelTitle.textContent =

            surahNames[currentSurah - 1] +

            " сураси · " +

            ayahNumber +

            "-оят";


        /*
           Манба матнлари ўзгартирилмайди.
        */

        panelArabic.textContent = row[0];

        panelTranslation.textContent = row[1];

        panelFootnotes.textContent = row[2] || "";


        panelNotes.hidden =

            !(row[2] || "").trim();


        panelNotes.open = false;

        panelMessage.textContent = "";


        panelSource.href =

            "https://quranenc.com/uz/browse/uzbek_mansour/" +

            currentSurah +

            "/" +

            ayahNumber;


        verseList.querySelectorAll(

            ".qr-selected-ayah"

        ).forEach((element) => {

            element.classList.remove(

                "qr-selected-ayah"

            );

        });


        const selectedElement = get(

            "ayah-" +

            currentSurah +

            "-" +

            ayahNumber

        );


        if (selectedElement) {

            selectedElement.classList.add(

                "qr-selected-ayah"

            );

        }


        ayahInput.value = String(ayahNumber);


        updatePanelButtons();


        if (!translationPanel.open) {

            translationPanel.showModal();

        }


        translationPanel.scrollTop = 0;


        console.info(

            "Таржима очилди:",

            reference

        );

    }


    /* =====================================
       26. ТАРЖИМА ПАНЕЛИНИ ЁПИШ
    ===================================== */

    function closeTranslationPanel() {

        if (translationPanel.open) {

            translationPanel.close();

        }

    }


    panelClose.addEventListener(

        "click",

        closeTranslationPanel

    );


    translationPanel.addEventListener(

        "close",

        () => {

            verseList.querySelectorAll(

                ".qr-selected-ayah"

            ).forEach((element) => {

                element.classList.remove(

                    "qr-selected-ayah"

                );

            });

        }

    );


    translationPanel.addEventListener(

        "click",

        (event) => {

            if (event.target !== translationPanel) {

                return;

            }

            const rect =

                translationPanel.getBoundingClientRect();


            if (

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom

            ) {

                closeTranslationPanel();

            }

        }

    );


    /* =====================================
       27. ПАНЕЛДА ОЯТНИ САҚЛАШ
    ===================================== */

    panelSave.addEventListener(

        "click",

        () => {

            if (selectedAyah === null) {

                return;

            }

            toggleBookmark(

                currentSurah +

                ":" +

                selectedAyah

            );

        }

    );


    panelStop.addEventListener(

        "click",

        () => {

            if (selectedAyah === null) {

                return;

            }

            saveLastRead(

                currentSurah +

                ":" +

                selectedAyah

            );

        }

    );


    /* =====================================
       28. ПАНЕЛДА ОЯТЛАРАРО ЎТИШ
    ===================================== */

    panelPrevious.addEventListener(

        "click",

        () => {

            if (selectedAyah > 1) {

                openAyahTranslation(

                    selectedAyah - 1

                );

            }

        }

    );


    panelNext.addEventListener(

        "click",

        () => {

            if (

                selectedAyah !== null &&

                selectedAyah < currentRows.length

            ) {

                openAyahTranslation(

                    selectedAyah + 1

                );

            }

        }

    );


    /* =====================================
       29. СУРА САРЛАВҲАСИ
    ===================================== */

    function createSurahHeading(surahNumber) {

        const heading = createElement(

            "div",

            "",

            "qr-surah-heading"

        );


        const leftOrnament = createElement(

            "span",

            "۞",

            "qr-heading-ornament"

        );


        const title = createElement(

            "h2",

            surahNames[surahNumber - 1] +

            " сураси",

            "qr-surah-title"

        );


        const rightOrnament = createElement(

            "span",

            "۞",

            "qr-heading-ornament"

        );


        leftOrnament.setAttribute(

            "aria-hidden",

            "true"

        );


        rightOrnament.setAttribute(

            "aria-hidden",

            "true"

        );


        heading.append(

            leftOrnament,

            title,

            rightOrnament

        );


        return heading;

    }


    /* =====================================
       30. МУСҲАФ КЎРИНИШИ
       ФАҚАТ АРАБЧА
    ===================================== */

    function createMushafView(

        surahNumber,

        rows

    ) {

        const wrapper = createElement(

            "div",

            "",

            "qr-mushaf-wrapper"

        );


        const heading = createSurahHeading(

            surahNumber

        );


        wrapper.append(heading);


        /*
           Бисмиллаҳ матни Фотиҳа сурасининг
           биринчи оятидан олинади.

           Тавба сураси бошида кўрсатилмайди.
           Фотиҳада такрорланмайди.
        */

        if (

            surahNumber !== 1 &&

            surahNumber !== 9

        ) {

            const bismillah = createElement(

                "div",

                "",

                "qr-bismillah"

            );


            bismillah.lang = "ar";

            bismillah.dir = "rtl";


            const data = getQuranData();

            const firstVerse = data?.[0]?.[0]?.[0];


            if (firstVerse) {

                bismillah.textContent = firstVerse;

            } else if (

                window.FiqhQuran &&

                typeof window.FiqhQuran.loadSurah === "function"

            ) {

                window.FiqhQuran.loadSurah(1)

                    .then((fatiha) => {

                        if (

                            bismillah.isConnected &&

                            fatiha?.[0]?.[0]

                        ) {

                            bismillah.textContent =

                                fatiha[0][0];

                        }

                    })

                    .catch(() => {

                        bismillah.remove();

                    });

            }


            wrapper.append(bismillah);

        }


        const textContainer = createElement(

            "div",

            "",

            "qr-mushaf-text"

        );


        textContainer.lang = "ar";

        textContainer.dir = "rtl";


        rows.forEach((row, index) => {

            const ayahNumber = index + 1;


            const reference =

                surahNumber +

                ":" +

                ayahNumber;


            const ayah = createElement(

                "span",

                "",

                "qr-inline-ayah"

            );


            ayah.id =

                "ayah-" +

                surahNumber +

                "-" +

                ayahNumber;


            ayah.dataset.reference = reference;

            ayah.tabIndex = 0;


            ayah.setAttribute(

                "role",

                "button"

            );


            ayah.setAttribute(

                "aria-haspopup",

                "dialog"

            );


            ayah.setAttribute(

                "aria-label",

                surahNames[surahNumber - 1] +

                " сураси, " +

                ayahNumber +

                "-оят. Таржимани очиш"

            );


            /*
               Арабча матн манбадан
               ўзгаришсиз олинади.
            */

            const arabicText = createElement(

                "span",

                row[0],

                "qr-ayah-text"

            );


            const number = createElement(

                "span",

                "۝" + toArabicNumber(ayahNumber),

                "qr-ayah-number"

            );


            number.setAttribute(

                "aria-hidden",

                "true"

            );


            ayah.append(

                arabicText,

                document.createTextNode(" "),

                number

            );


            ayah.addEventListener(

                "click",

                () => {

                    openAyahTranslation(

                        ayahNumber

                    );

                }

            );


            ayah.addEventListener(

                "keydown",

                (event) => {

                    if (

                        event.key === "Enter" ||

                        event.key === " "

                    ) {

                        event.preventDefault();

                        openAyahTranslation(

                            ayahNumber

                        );

                    }

                }

            );


            textContainer.append(

                ayah,

                document.createTextNode(" ")

            );

        });


        wrapper.append(textContainer);


        return wrapper;

    }


    /* =====================================
       31. АРАБЧА ВА ТАРЖИМА РЕЖИМИ
    ===================================== */

    function createTranslatedView(

        surahNumber,

        rows

    ) {

        const fragment =

            document.createDocumentFragment();


        fragment.append(

            createSurahHeading(surahNumber)

        );


        rows.forEach((row, index) => {

            const ayahNumber = index + 1;


            const reference =

                surahNumber +

                ":" +

                ayahNumber;


            const article = document.createElement(

                "article"

            );


            article.id =

                "ayah-" +

                surahNumber +

                "-" +

                ayahNumber;


            article.dataset.reference = reference;

            article.tabIndex = -1;


            const number = createElement(

                "strong",

                reference

            );


            const saveButton = createButton(

                "☆ Сақлаш",

                "qr-save-button"

            );


            saveButton.dataset.reference = reference;


            saveButton.addEventListener(

                "click",

                () => {

                    toggleBookmark(reference);

                }

            );


            const stopButton = createButton(

                "Шу ерда тўхтадим",

                "stop qr-stop-button"

            );


            stopButton.dataset.reference = reference;


            stopButton.addEventListener(

                "click",

                () => {

                    saveLastRead(reference);

                }

            );


            const arabic = createElement(

                "p",

                row[0],

                "qr-arabic"

            );


            arabic.lang = "ar";

            arabic.dir = "rtl";


            const translation = createElement(

                "p",

                row[1],

                "qr-translation"

            );


            translation.lang = "uz-Cyrl";

            translation.dir = "ltr";


            article.append(

                number,

                saveButton,

                stopButton,

                arabic,

                translation

            );


            if ((row[2] || "").trim()) {

                const details = document.createElement(

                    "details"

                );


                const summary = createElement(

                    "summary",

                    "Изоҳ"

                );


                const note = createElement(

                    "p",

                    row[2]

                );


                details.append(

                    summary,

                    note

                );


                article.append(details);

            }


            fragment.append(article);

        });


        return fragment;

    }


    /* =====================================
       32. СУРА МАЪЛУМОТЛАРИ
    ===================================== */

    function updateSurahInformation(

        surahNumber,

        ayahNumber

    ) {

        const count = ayahCounts[

            surahNumber - 1

        ];


        const juzNumber = getJuzNumber(

            surahNumber,

            ayahNumber

        );


        surahInfo.textContent =

            surahNumber +

            ". " +

            surahNames[surahNumber - 1] +

            " сураси · " +

            count +

            " оят · " +

            juzNumber +

            "-пора";


        surahSelect.value = String(

            surahNumber

        );


        ayahInput.max = String(count);

        ayahInput.value = String(ayahNumber);

        ayahInput.setCustomValidity("");


        juzSelect.value = String(juzNumber);


        sourceLink.href =

            "https://quranenc.com/uz/browse/uzbek_mansour/" +

            surahNumber +

            "/" +

            ayahNumber;


        previousButton.disabled =

            surahNumber === 1;


        nextButton.disabled =

            surahNumber === 114;


        previousButton.textContent =

            surahNumber > 1

                ? "← " +

                  surahNames[surahNumber - 2]

                : "← Олдинги сура";


        nextButton.textContent =

            surahNumber < 114

                ? surahNames[surahNumber] +

                  " →"

                : "Кейинги сура →";

    }


    /* =====================================
       33. ОЯТГА АВТОМАТИК ЎТИШ
    ===================================== */

    function scrollToAyah(

        surahNumber,

        ayahNumber

    ) {

        if (ayahNumber === 1) {

            reader.scrollTop = 0;

            return;

        }


        const target = get(

            "ayah-" +

            surahNumber +

            "-" +

            ayahNumber

        );


        if (!target) {

            return;

        }


        const header = reader.querySelector(

            "header"

        );


        const headerHeight =

            header?.offsetHeight || 0;


        const targetRect =

            target.getBoundingClientRect();


        const readerRect =

            reader.getBoundingClientRect();


        const position =

            reader.scrollTop +

            targetRect.top -

            readerRect.top -

            headerHeight -

            20;


        reader.scrollTop = Math.max(

            0,

            position

        );


        target.focus({

            preventScroll: true

        });

    }


    /* =====================================
       34. ЮКЛАШ ХАБАРИ
    ===================================== */

    function showLoading(surahNumber) {

        const wrapper = createElement(

            "div",

            "",

            "qr-loading"

        );


        /*
           Мавжуд verses.js билан
           такрорий сўровларни чеклаш.
        */

        wrapper.dataset.loadingSurah =

            String(surahNumber);


        const title = createElement(

            "h3",

            surahNames[surahNumber - 1] +

            " сураси"

        );


        const text = createElement(

            "p",

            "Оятлар юкланмоқда…"

        );


        const progress = document.createElement(

            "progress"

        );


        progress.setAttribute(

            "aria-label",

            "Оятлар юкланмоқда"

        );


        wrapper.append(

            title,

            text,

            progress

        );


        verseList.replaceChildren(wrapper);

        reader.scrollTop = 0;

    }


    /* =====================================
       35. ХАТОЛИК ХАБАРИ
    ===================================== */

    function showReaderError(message) {

        const wrapper = createElement(

            "div",

            "",

            "qr-loading qr-error"

        );


        wrapper.dataset.loadingSurah =

            String(currentSurah);


        const title = createElement(

            "h3",

            "Маълумот юкланмади"

        );


        const text = createElement(

            "p",

            message

        );


        const retryButton = createButton(

            "Қайта юклаш"

        );


        retryButton.addEventListener(

            "click",

            () => {

                readSurah(

                    currentSurah,

                    currentAyah

                );

            }

        );


        wrapper.append(

            title,

            text,

            retryButton

        );


        verseList.replaceChildren(wrapper);

        reader.scrollTop = 0;

    }


    /* =====================================
       36. СУРАНИ ОЧИШ
    ===================================== */

    async function readSurah(

        surahNumber = 1,

        ayahNumber = 1

    ) {

        surahNumber = Number(surahNumber);

        ayahNumber = Number(ayahNumber);


        if (

            !isValidReference(

                surahNumber,

                ayahNumber

            )

        ) {

            showMessage(

                "Сура ёки оят рақами нотўғри.",

                true

            );

            return;

        }


        const requestVersion = ++renderVersion;


        currentSurah = surahNumber;

        currentAyah = ayahNumber;

        selectedAyah = null;

        currentRows = [];


        closeTranslationPanel();

        clearMessage();


        bookmarkList.hidden = true;


        bookmarksButton.setAttribute(

            "aria-expanded",

            "false"

        );


        updateSurahInformation(

            surahNumber,

            ayahNumber

        );


        updateModeButtons();


        const data = getQuranData();


        let rows = data?.[surahNumber - 1];


        /* СУРА ҲАЛИ ЮКЛАНМАГАН БЎЛСА */

        if (!validateSurah(rows, surahNumber)) {

            showLoading(surahNumber);


            try {

                if (

                    !window.FiqhQuran ||

                    typeof window.FiqhQuran.loadSurah

                    !== "function"

                ) {

                    throw new Error(

                        "Қуръон маълумотлар файли мавжуд эмас."

                    );

                }


                rows = await window.FiqhQuran.loadSurah(

                    surahNumber

                );


            } catch (error) {

                if (requestVersion !== renderVersion) {

                    return;

                }


                console.error(

                    "Сура юклаш хатоси:",

                    error

                );


                showReaderError(

                    "Сурани юклаб бўлмади. "
                    + "Интернет алоқасини ёки "
                    + "Қуръон маълумотлар манбасини "
                    + "текширинг."

                );

                return;

            }

        }


        /*
           Эски сўров натижаси янги танланган
           суранинг устига ёзилмаслиги учун.
        */

        if (

            requestVersion !== renderVersion ||

            !reader.open

        ) {

            return;

        }


        if (!validateSurah(rows, surahNumber)) {

            showReaderError(

                "Оятлар сони ёки матн тузилиши "
                + "текширувдан ўтмади."

            );

            return;

        }


        currentRows = rows;


        /* ФАҚАТ АРАБЧА КЎРИНИШ */

        if (readingMode === "arabic") {

            const mushaf = createMushafView(

                surahNumber,

                rows

            );

            verseList.replaceChildren(mushaf);

        }


        /* АРАБЧА ВА ТАРЖИМА КЎРИНИШИ */

        else {

            const translated = createTranslatedView(

                surahNumber,

                rows

            );

            verseList.replaceChildren(translated);

        }


        updateVerseAppearance();

        updateBookmarkCount();

        updateResumeButton();


        requestAnimationFrame(() => {

            if (

                requestVersion === renderVersion &&

                reader.open

            ) {

                scrollToAyah(

                    surahNumber,

                    ayahNumber

                );

            }

        });

    }


    /* =====================================
       37. СУРА ТАНЛАШ
    ===================================== */

    surahSelect.addEventListener(

        "change",

        () => {

            readSurah(

                Number(surahSelect.value),

                1

            );

        }

    );


    /* =====================================
       38. ОЯТ РАҚАМИ БЎЙИЧА ЎТИШ
    ===================================== */

    function goToAyah() {

        const surahNumber = Number(

            surahSelect.value

        );


        const ayahNumber = Number(

            ayahInput.value

        );


        if (

            !isValidReference(

                surahNumber,

                ayahNumber

            )

        ) {

            ayahInput.setCustomValidity(

                "1 дан " +

                ayahCounts[surahNumber - 1] +

                " гача оят рақамини киритинг."

            );

            ayahInput.reportValidity();

            return;

        }


        ayahInput.setCustomValidity("");


        readSurah(

            surahNumber,

            ayahNumber

        );

    }


    goButton.addEventListener(

        "click",

        goToAyah

    );


    ayahInput.addEventListener(

        "input",

        () => {

            ayahInput.setCustomValidity("");

        }

    );


    ayahInput.addEventListener(

        "keydown",

        (event) => {

            if (event.key === "Enter") {

                event.preventDefault();

                goToAyah();

            }

        }

    );


    /* =====================================
       39. ПОРА БЎЙИЧА ЎТИШ
    ===================================== */

    juzSelect.addEventListener(

        "change",

        () => {

            const selected = Number(

                juzSelect.value

            );


            const item = juzStarts[

                selected - 1

            ];


            if (!item) {

                return;

            }


            readSurah(

                item[0],

                item[1]

            );

        }

    );


    /* =====================================
       40. ОЛДИНГИ СУРА
    ===================================== */

    previousButton.addEventListener(

        "click",

        () => {

            if (currentSurah > 1) {

                readSurah(

                    currentSurah - 1,

                    1

                );

            }

        }

    );


    /* =====================================
       41. КЕЙИНГИ СУРА
    ===================================== */

    nextButton.addEventListener(

        "click",

        () => {

            if (currentSurah < 114) {

                readSurah(

                    currentSurah + 1,

                    1

                );

            }

        }

    );


    /* =====================================
       42. ЮҚОРИГА ҚАЙТИШ
    ===================================== */

    topButton.addEventListener(

        "click",

        () => {

            const reduceMotion = window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches;


            reader.scrollTo({

                top: 0,

                behavior: reduceMotion

                    ? "auto"

                    : "smooth"

            });

        }

    );


    /* =====================================
       43. ҚУРЪОН ОЙНАСИНИ ОЧИШ
    ===================================== */

    function openReader(event) {

        if (event) {

            event.preventDefault();

        }


        const pricingModal = get(

            "pricingModal"

        );


        if (pricingModal?.open) {

            return;

        }


        const infoModal = get(

            "infoModal"

        );


        if (infoModal?.open) {

            infoModal.close();

        }


        const mobileMenu = get(

            "mobileMenu"

        );


        const menuButton = get(

            "menuButton"

        );


        if (mobileMenu) {

            mobileMenu.hidden = true;

        }


        if (menuButton) {

            menuButton.setAttribute(

                "aria-expanded",

                "false"

            );

        }


        const searchPanel = get(

            "searchPanel"

        );


        if (searchPanel) {

            searchPanel.hidden = true;

        }


        /*
           ҚУРЪОН ҲАР САФАР
           ФАҚАТ АРАБЧА ОЧИЛАДИ.
        */

        readingMode = "arabic";

        updateModeButtons();


        if (!reader.open) {

            reader.showModal();

        }


        document.body.classList.add(

            "quran-reader-open"

        );


        const reference = parseReference(

            lastRead

        );


        if (reference) {

            readSurah(

                reference.surah,

                reference.ayah

            );

        } else {

            readSurah(1, 1);

        }

    }


    /* =====================================
       44. ҚУРЪОН ОЙНАСИНИ ЁПИШ
    ===================================== */

    function closeReader() {

        renderVersion++;

        closeTranslationPanel();


        if (reader.open) {

            reader.close();

        }

    }


    closeButton.addEventListener(

        "click",

        closeReader

    );


    reader.addEventListener(

        "close",

        () => {

            renderVersion++;

            closeTranslationPanel();

            clearMessage();


            document.body.classList.remove(

                "quran-reader-open"

            );


            bookmarkList.hidden = true;


            bookmarksButton.setAttribute(

                "aria-expanded",

                "false"

            );


            selectedAyah = null;

        }

    );


    /*
       Мутолаа вақтида саҳифа тасодифан
       ёпилиб кетмаслиги учун асосий ойна
       фақат × ёки Escape орқали ёпилади.
    */


    /* =====================================
       45. БОШ САҲИФАДАГИ ЎҚИШ ТУГМАСИ
    ===================================== */

    const readQuranButton = get(

        "readQuran"

    );


    if (readQuranButton) {

        readQuranButton.setAttribute(

            "aria-controls",

            "qr"

        );


        readQuranButton.setAttribute(

            "aria-haspopup",

            "dialog"

        );


        readQuranButton.addEventListener(

            "click",

            openReader

        );

    }


    /* =====================================
       46. МЕНЮДАГИ ҚУРЪОН ҲАВОЛАЛАРИ
    ===================================== */

    const quranLinks = document.querySelectorAll(

        'a[href="#quran"]'

    );


    quranLinks.forEach((link) => {

        link.setAttribute(

            "aria-controls",

            "qr"

        );


        link.setAttribute(

            "aria-haspopup",

            "dialog"

        );


        link.addEventListener(

            "click",

            openReader

        );

    });


    /* =====================================
       47. БРАУЗЕР ОЙНАЛАРИ ЎРТАСИДА
       МАЪЛУМОТЛАРНИ ЯНГИЛАШ
    ===================================== */

    window.addEventListener(

        "storage",

        (event) => {

            if (

                event.key ===

                STORAGE_PREFIX + "marks"

            ) {

                const saved = getStorage(

                    "marks",

                    []

                );


                if (Array.isArray(saved)) {

                    bookmarks.clear();


                    saved.forEach((reference) => {

                        if (parseReference(reference)) {

                            bookmarks.add(reference);

                        }

                    });


                    updateBookmarkCount();

                    updateVerseAppearance();

                    updatePanelButtons();


                    if (!bookmarkList.hidden) {

                        renderBookmarks();

                    }

                }

            }


            if (

                event.key ===

                STORAGE_PREFIX + "last"

            ) {

                const reference = getStorage(

                    "last",

                    "1:1"

                );


                if (parseReference(reference)) {

                    lastRead = reference;

                    updateResumeButton();

                    updateVerseAppearance();

                    updatePanelButtons();

                }

            }


            if (

                event.key ===

                STORAGE_PREFIX + "size"

            ) {

                const size = Number(

                    getStorage(

                        "size",

                        DEFAULT_FONT_SIZE

                    )

                );


                if (Number.isFinite(size)) {

                    fontSize = Math.max(

                        MIN_FONT_SIZE,

                        Math.min(

                            MAX_FONT_SIZE,

                            size

                        )

                    );


                    applyFontSize();

                }

            }

        }

    );


    /* =====================================
       48. БОШЛАНҒИЧ ТЕКШИРУВ
    ===================================== */

    function validateConfiguration() {

        const totalAyahs = ayahCounts.reduce(

            (sum, count) => sum + count,

            0

        );


        if (surahNames.length !== 114) {

            return false;

        }


        if (ayahCounts.length !== 114) {

            return false;

        }


        if (totalAyahs !== 6236) {

            return false;

        }


        if (juzStarts.length !== 30) {

            return false;

        }


        return juzStarts.every((item) => {

            return isValidReference(

                item[0],

                item[1]

            );

        });

    }


    /* =====================================
       49. ДАСТУРНИ ИШГА ТУШИРИШ
    ===================================== */

    function initializeReader() {

        if (!validateConfiguration()) {

            console.error(

                "Қуръон бўлими созламаларида "
                + "хатолик аниқланди."

            );

            return;

        }


        populateSurahs();

        populateJuz();

        applyFontSize();

        updateModeButtons();

        updateBookmarkCount();

        updateResumeButton();


        console.info(

            "Fiqh Media Education — "
            + "Мусҳаф мутолааси 3.0 ишга тушди."

        );

    }


    initializeReader();


    /* =====================================
       FIQH MEDIA EDUCATION
       READER.JS VERSION 3.0
       КОД ТУГАДИ
    ===================================== */

})();
