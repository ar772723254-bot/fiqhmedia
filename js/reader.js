"use strict";

/* =========================================
   FIQH MEDIA EDUCATION
   ҚУРЪОНИ КАРИМ МУТОЛААСИ
   READER.JS
   VERSION 2.0
========================================= */

(() => {

    /* =====================================
       01. АСОСИЙ СОЗЛАМАЛАР
    ===================================== */

    const STORAGE_PREFIX = "fm-reader-";

    const DEFAULT_FONT_SIZE = 34;

    const MIN_FONT_SIZE = 24;

    const MAX_FONT_SIZE = 62;

    const FONT_STEP = 2;


    /* =====================================
       02. ҚУРЪОНИ КАРИМНИНГ 114 СУРАСИ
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
       03. ҲАР БИР СУРАДАГИ ОЯТЛАР СОНИ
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

        { juz: 1, surah: 1, ayah: 1 },

        { juz: 2, surah: 2, ayah: 142 },

        { juz: 3, surah: 2, ayah: 253 },

        { juz: 4, surah: 3, ayah: 93 },

        { juz: 5, surah: 4, ayah: 24 },

        { juz: 6, surah: 4, ayah: 148 },

        { juz: 7, surah: 5, ayah: 82 },

        { juz: 8, surah: 6, ayah: 111 },

        { juz: 9, surah: 7, ayah: 88 },

        { juz: 10, surah: 8, ayah: 41 },

        { juz: 11, surah: 9, ayah: 93 },

        { juz: 12, surah: 11, ayah: 6 },

        { juz: 13, surah: 12, ayah: 53 },

        { juz: 14, surah: 15, ayah: 1 },

        { juz: 15, surah: 17, ayah: 1 },

        { juz: 16, surah: 18, ayah: 75 },

        { juz: 17, surah: 21, ayah: 1 },

        { juz: 18, surah: 23, ayah: 1 },

        { juz: 19, surah: 25, ayah: 21 },

        { juz: 20, surah: 27, ayah: 56 },

        { juz: 21, surah: 29, ayah: 46 },

        { juz: 22, surah: 33, ayah: 31 },

        { juz: 23, surah: 36, ayah: 28 },

        { juz: 24, surah: 39, ayah: 32 },

        { juz: 25, surah: 41, ayah: 47 },

        { juz: 26, surah: 46, ayah: 1 },

        { juz: 27, surah: 51, ayah: 31 },

        { juz: 28, surah: 58, ayah: 1 },

        { juz: 29, surah: 67, ayah: 1 },

        { juz: 30, surah: 78, ayah: 1 }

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

        if (!/^[0-9]+:[0-9]+$/.test(reference)) {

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

        Math.min(

            MAX_FONT_SIZE,

            fontSize

        )

    );


    let lastRead = getStorage(

        "last",

        "1:1"

    );


    if (!parseReference(lastRead)) {

        lastRead = "1:1";

    }


    const storedBookmarks = getStorage(

        "marks",

        []

    );


    const bookmarks = new Set(

        Array.isArray(storedBookmarks)

            ? storedBookmarks.filter(

                (reference) => {

                    return parseReference(reference) !== null;

                }

            )

            : []

    );


    let translationVisible = getStorage(

        "translation-visible",

        true

    ) !== false;


    let messageTimer;


    /* =====================================
       08. ҚУРЪОН МАЪЛУМОТЛАРИНИ ОЛИШ
    ===================================== */

    function getQuranData() {

        if (

            typeof verses !== "undefined" &&

            Array.isArray(verses)

        ) {

            return verses;

        }

        if (Array.isArray(window.verses)) {

            return window.verses;

        }

        if (Array.isArray(window.QURAN_DATA)) {

            return window.QURAN_DATA;

        }

        return null;

    }


    /* =====================================
       09. СУРА МАЪЛУМОТЛАРИНИ ТЕКШИРИШ
    ===================================== */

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

        for (let index = 0; index < rows.length; index++) {

            const row = rows[index];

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

                row[2] !== undefined &&

                row[2] !== null &&

                typeof row[2] !== "string"

            ) {

                return false;

            }

        }

        return true;

    }


    /* =====================================
       10. МУТОЛАА ОЙНАСИНИ ЯРАТИШ
    ===================================== */

    const existingReader = document.getElementById(
        "qr"
    );


    if (existingReader) {

        return;

    }


    const reader = document.createElement(
        "dialog"
    );


    reader.id = "qr";

    reader.setAttribute(

        "aria-label",

        "Қуръони Карим мутолааси"

    );


    reader.innerHTML = `

        <header>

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
                title="Оят рақами"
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
                aria-label="Мутолаа ойнасини ёпиш"
                title="Ёпиш"
            >
                ×
            </button>

        </header>


        <aside>

            <select
                id="qrJuzSelect"
                aria-label="Порани танланг"
            >

                <option value="">
                    Пора
                </option>

            </select>


            <button
                type="button"
                id="qrFontMinus"
                aria-label="Арабча ҳарфларни кичрайтириш"
                title="Ҳарфларни кичрайтириш"
            >
                A−
            </button>


            <button
                type="button"
                id="qrFontPlus"
                aria-label="Арабча ҳарфларни катталаштириш"
                title="Ҳарфларни катталаштириш"
            >
                A+
            </button>


            <button
                type="button"
                id="qrBookmarks"
            >
                ☆ Хатчўплар
            </button>


            <button
                type="button"
                id="qrTranslation"
                aria-pressed="true"
            >
                Таржимани яшириш
            </button>


            <button
                type="button"
                id="qrResume"
            >
                Давом эттириш
            </button>


            <p id="qrSurahInfo"></p>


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


            <p>

                Мутолаа жойини сақлаш учун тегишли
                оят ёнидаги «Шу ерда тўхтадим»
                тугмасини босинг.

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


        <section
            id="qrVerseList"
            aria-label="Қуръон оятлари"
        ></section>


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
       11. БОШҚАРУВ ЭЛЕМЕНТЛАРИ
    ===================================== */

    const surahSelect = reader.querySelector(
        "#qrSurahSelect"
    );

    const ayahInput = reader.querySelector(
        "#qrAyahInput"
    );

    const juzSelect = reader.querySelector(
        "#qrJuzSelect"
    );

    const goButton = reader.querySelector(
        "#qrGoButton"
    );

    const closeButton = reader.querySelector(
        "#qrCloseButton"
    );

    const fontMinusButton = reader.querySelector(
        "#qrFontMinus"
    );

    const fontPlusButton = reader.querySelector(
        "#qrFontPlus"
    );

    const bookmarksButton = reader.querySelector(
        "#qrBookmarks"
    );

    const translationButton = reader.querySelector(
        "#qrTranslation"
    );

    const resumeButton = reader.querySelector(
        "#qrResume"
    );

    const sourceLink = reader.querySelector(
        "#qrSourceLink"
    );

    const surahInfo = reader.querySelector(
        "#qrSurahInfo"
    );

    const messageBox = reader.querySelector(
        "#qrMessage"
    );

    const bookmarkList = reader.querySelector(
        "#qrBookmarkList"
    );

    const verseList = reader.querySelector(
        "#qrVerseList"
    );

    const previousButton = reader.querySelector(
        "#qrPreviousSurah"
    );

    const nextButton = reader.querySelector(
        "#qrNextSurah"
    );

    const topButton = reader.querySelector(
        "#qrTopButton"
    );


    /* =====================================
       12. ЁРДАМЧИ ЭЛЕМЕНТ ЯРАТИШ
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


    function createButton(text, className = "") {

        const button = createElement(

            "button",

            text,

            className

        );

        button.type = "button";

        return button;

    }


    /* =====================================
       13. СУРАЛАР РЎЙХАТИНИ ЧИҚАРИШ
    ===================================== */

    function populateSurahs() {

        surahSelect.replaceChildren();

        surahNames.forEach((name, index) => {

            const number = index + 1;

            const option = document.createElement(
                "option"
            );

            option.value = String(number);

            option.textContent =

                number +

                ". " +

                name;

            surahSelect.append(option);

        });

    }


    /* =====================================
       14. ПОРАЛАР РЎЙХАТИНИ ЧИҚАРИШ
    ===================================== */

    function populateJuz() {

        juzSelect.replaceChildren();

        const placeholder = document.createElement(
            "option"
        );

        placeholder.value = "";

        placeholder.textContent = "Пора";

        juzSelect.append(placeholder);


        juzStarts.forEach((item) => {

            const option = document.createElement(
                "option"
            );

            option.value = String(item.juz);

            option.textContent =

                item.juz +

                "-пора";

            juzSelect.append(option);

        });

    }


    /* =====================================
       15. ОЯТНИНГ ҚАЙСИ ПОРАДА ЭКАНИ
    ===================================== */

    function getJuzNumber(surah, ayah) {

        let result = 1;

        for (const item of juzStarts) {

            const reached =

                surah > item.surah ||

                (

                    surah === item.surah &&

                    ayah >= item.ayah

                );

            if (reached) {

                result = item.juz;

            } else {

                break;

            }

        }

        return result;

    }


    /* =====================================
       16. БИЛДИРИШНОМАЛАР
    ===================================== */

    function showMessage(message, permanent = false) {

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
       17. ҲАРФ ЎЛЧАМИНИ БОШҚАРИШ
    ===================================== */

    function applyFontSize() {

        reader.style.setProperty(

            "--arab",

            fontSize + "px"

        );

        fontMinusButton.disabled =

            fontSize <= MIN_FONT_SIZE;

        fontPlusButton.disabled =

            fontSize >= MAX_FONT_SIZE;

        fontMinusButton.title =

            "Кичрайтириш. Жорий ўлчам " +

            fontSize +

            " пиксел";

        fontPlusButton.title =

            "Катталаштириш. Жорий ўлчам " +

            fontSize +

            " пиксел";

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

        saveStorage(

            "size",

            fontSize

        );

        showMessage(

            "Ҳарф ўлчами " +

            fontSize +

            " пиксел"

        );

    }


    fontMinusButton.addEventListener(

        "click",

        () => {

            changeFontSize(-FONT_STEP);

        }

    );


    fontPlusButton.addEventListener(

        "click",

        () => {

            changeFontSize(FONT_STEP);

        }

    );


    /* =====================================
       18. ТАРЖИМАНИ КЎРСАТИШ ВА ЯШИРИШ
    ===================================== */

    function applyTranslationVisibility() {

        const elements = verseList.querySelectorAll(

            ".qr-translation, .qr-footnotes"

        );

        elements.forEach((element) => {

            element.hidden = !translationVisible;

        });

        translationButton.textContent =

            translationVisible

                ? "Таржимани яшириш"

                : "Таржимани кўрсатиш";

        translationButton.setAttribute(

            "aria-pressed",

            String(translationVisible)

        );

    }


    translationButton.addEventListener(

        "click",

        () => {

            translationVisible = !translationVisible;

            applyTranslationVisibility();

            saveStorage(

                "translation-visible",

                translationVisible

            );

        }

    );


    /* =====================================
       19. ХАТЧЎПЛАР СОНИ
    ===================================== */

    function updateBookmarkCount() {

        if (bookmarks.size === 0) {

            bookmarksButton.textContent =

                "☆ Хатчўплар";

        } else {

            bookmarksButton.textContent =

                "★ Хатчўплар (" +

                bookmarks.size +

                ")";

        }

    }


    /* =====================================
       20. ХАТЧЎП ТУГМАСИ ҲОЛАТИ
    ===================================== */

    function updateBookmarkButton(

        button,

        reference

    ) {

        const saved = bookmarks.has(reference);

        button.textContent = saved

            ? "★ Сақланган"

            : "☆ Сақлаш";

        button.setAttribute(

            "aria-pressed",

            String(saved)

        );

        button.title = saved

            ? "Хатчўпдан олиб ташлаш"

            : "Оятни сақлаш";

        button.setAttribute(

            "aria-label",

            reference +

            " — " +

            button.title

        );

    }


    /* =====================================
       21. ХАТЧЎП ҚЎШИШ ЁКИ ОЛИБ ТАШЛАШ
    ===================================== */

    function toggleBookmark(

        reference,

        button

    ) {

        const parsed = parseReference(reference);

        if (!parsed) {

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


        const persisted = saveStorage(

            "marks",

            [...bookmarks]

        );


        updateBookmarkButton(

            button,

            reference

        );

        updateBookmarkCount();


        if (!bookmarkList.hidden) {

            renderBookmarks();

        }


        if (!persisted) {

            button.title =

                "Ўзгариш фақат жорий сеансда сақланди.";

            button.textContent =

                alreadySaved

                    ? "☆ Олиб ташланди"

                    : "★ Жорий сеансда";

            return;

        }

    }


    /* =====================================
       22. ХАТЧЎПЛАР РЎЙХАТИ
    ===================================== */

    function renderBookmarks() {

        bookmarkList.replaceChildren();

        if (bookmarks.size === 0) {

            bookmarkList.textContent =

                "Ҳозирча сақланган оятлар мавжуд эмас.";

            return;

        }


        const sortedBookmarks = [

            ...bookmarks

        ].sort((first, second) => {

            const a = parseReference(first);

            const b = parseReference(second);

            return (

                a.surah - b.surah ||

                a.ayah - b.ayah

            );

        });


        sortedBookmarks.forEach((reference) => {

            const parsed = parseReference(
                reference
            );

            if (!parsed) {

                return;

            }

            const surahName = surahNames[

                parsed.surah - 1

            ];

            const button = createButton(

                surahName +

                " · " +

                parsed.ayah +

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

                        parsed.surah,

                        parsed.ayah

                    );

                }

            );

            bookmarkList.append(button);

        });

    }


    bookmarksButton.setAttribute(

        "aria-expanded",

        "false"

    );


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
       23. ОХИРГИ ЎҚИЛГАН ОЯТ
    ===================================== */

    function updateLastReadButtons() {

        const buttons = verseList.querySelectorAll(
            ".stop"
        );

        buttons.forEach((button) => {

            const selected =

                button.dataset.reference === lastRead;

            button.textContent = selected

                ? "✓ Ўқиш белгиси"

                : "Шу ерда тўхтадим";

            button.setAttribute(

                "aria-pressed",

                String(selected)

            );

        });

    }


    function saveLastRead(reference, button) {

        const parsed = parseReference(reference);

        if (!parsed) {

            return;

        }

        lastRead = reference;

        const persisted = saveStorage(

            "last",

            lastRead

        );

        updateLastReadButtons();

        updateResumeButton();


        if (!persisted) {

            button.textContent =

                "Фақат жорий сеансда";

            return;

        }

        button.textContent =

            "✓ Ўқиш жойи сақланди";

    }


    /* =====================================
       24. ДАВОМ ЭТТИРИШ ТУГМАСИ
    ===================================== */

    function updateResumeButton() {

        const parsed = parseReference(lastRead);

        if (!parsed) {

            return;

        }

        resumeButton.textContent =

            "Давом эттириш · " +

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

            if (!parsed) {

                return;

            }

            readSurah(

                parsed.surah,

                parsed.ayah

            );

        }

    );


    /* =====================================
       25. ОЯТ КАРТОЧКАСИНИ ЯРАТИШ
    ===================================== */

    function createVerseCard(

        surahNumber,

        ayahNumber,

        verseData

    ) {

        const reference =

            surahNumber +

            ":" +

            ayahNumber;


        const arabicText = verseData[0];

        const translationText = verseData[1];

        const footnotesText = verseData[2] || "";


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


        article.setAttribute(

            "aria-label",

            surahNames[surahNumber - 1] +

            " сураси, " +

            ayahNumber +

            "-оят"

        );


        /* ОЯТ РАҚАМИ */

        const numberLabel = createElement(

            "strong",

            reference

        );


        /* ХАТЧЎП ТУГМАСИ */

        const bookmarkButton = createButton(

            "☆ Сақлаш",

            "qr-save"

        );


        updateBookmarkButton(

            bookmarkButton,

            reference

        );


        bookmarkButton.addEventListener(

            "click",

            () => {

                toggleBookmark(

                    reference,

                    bookmarkButton

                );

            }

        );


        /* ЎҚИШ ЖОЙИНИ САҚЛАШ */

        const stopButton = createButton(

            "Шу ерда тўхтадим",

            "stop"

        );

        stopButton.dataset.reference = reference;


        if (lastRead === reference) {

            stopButton.textContent =

                "✓ Ўқиш белгиси";

        }


        stopButton.setAttribute(

            "aria-pressed",

            String(lastRead === reference)

        );


        stopButton.addEventListener(

            "click",

            () => {

                saveLastRead(

                    reference,

                    stopButton

                );

            }

        );


        /* АРАБЧА АСЛ МАТН */

        const arabicParagraph = createElement(

            "p",

            arabicText,

            "qr-arabic"

        );

        arabicParagraph.lang = "ar";

        arabicParagraph.dir = "rtl";


        /* ЎЗБЕКЧА МАЪНОЛАР ТАРЖИМАСИ */

        const translationParagraph = createElement(

            "p",

            translationText,

            "qr-translation"

        );

        translationParagraph.lang = "uz-Cyrl";

        translationParagraph.dir = "ltr";

        translationParagraph.hidden =

            !translationVisible;


        /* КАРТОЧКАГА ЖОЙЛАШТИРИШ */

        article.append(

            numberLabel,

            bookmarkButton,

            stopButton,

            arabicParagraph,

            translationParagraph

        );


        /* ТАРЖИМА ИЗОҲЛАРИ */

        if (footnotesText.trim() !== "") {

            const details = document.createElement(
                "details"
            );

            details.className = "qr-footnotes";

            details.hidden = !translationVisible;


            const summary = createElement(

                "summary",

                "Изоҳ"

            );


            const footnotes = createElement(

                "p",

                footnotesText

            );

            footnotes.lang = "uz-Cyrl";


            details.append(

                summary,

                footnotes

            );


            article.append(details);

        }


        return article;

    }


    /* =====================================
       26. СУРА ҲАҚИДА МАЪЛУМОТ
    ===================================== */

    function updateSurahInformation(

        surahNumber,

        ayahNumber

    ) {

        const name = surahNames[

            surahNumber - 1

        ];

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

            name +

            " сураси · " +

            count +

            " оят · " +

            juzNumber +

            "-пора";


        surahSelect.value = String(
            surahNumber
        );

        ayahInput.max = String(count);

        ayahInput.value = String(
            ayahNumber
        );

        juzSelect.value = String(
            juzNumber
        );


        sourceLink.href =

            "https://quranenc.com/uz/browse/uzbek_mansour/" +

            surahNumber +

            "/" +

            ayahNumber;


        previousButton.disabled =

            surahNumber <= 1;


        nextButton.disabled =

            surahNumber >= 114;


        if (surahNumber > 1) {

            previousButton.textContent =

                "← " +

                surahNames[surahNumber - 2];

        } else {

            previousButton.textContent =

                "← Олдинги сура";

        }


        if (surahNumber < 114) {

            nextButton.textContent =

                surahNames[surahNumber] +

                " →";

        } else {

            nextButton.textContent =

                "Кейинги сура →";

        }

    }


    /* =====================================
       27. ХАТОЛИК ХАБАРИ
    ===================================== */

    function showReaderError(message) {

        verseList.replaceChildren();

        const article = document.createElement(
            "article"
        );

        const heading = createElement(

            "h3",

            "Маълумот юкланмади"

        );

        const paragraph = createElement(

            "p",

            message

        );

        const retryButton = createButton(

            "Қайта текшириш"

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

        article.append(

            heading,

            paragraph,

            retryButton

        );

        verseList.append(article);

        reader.scrollTop = 0;

    }


    /* =====================================
       28. КЕРАКЛИ ОЯТГА ЎТИШ
    ===================================== */

    function scrollToAyah(

        surahNumber,

        ayahNumber

    ) {

        const target = document.getElementById(

            "ayah-" +

            surahNumber +

            "-" +

            ayahNumber

        );

        if (!target) {

            return;

        }


        if (ayahNumber === 1) {

            reader.scrollTop = 0;

            return;

        }


        const header = reader.querySelector(
            "header"
        );

        const headerHeight = header

            ? header.offsetHeight

            : 0;


        const targetRect =

            target.getBoundingClientRect();


        const readerRect =

            reader.getBoundingClientRect();


        const scrollPosition =

            reader.scrollTop +

            targetRect.top -

            readerRect.top -

            headerHeight -

            8;


        reader.scrollTop = Math.max(

            0,

            scrollPosition

        );


        target.focus({

            preventScroll: true

        });

    }


    /* =====================================
       29. СУРАНИ ОЧИШ
    ===================================== */

    function readSurah(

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


        currentSurah = surahNumber;

        currentAyah = ayahNumber;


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


        const quranData = getQuranData();


        /* ҚУРЪОН БАЗАСИНИ ТЕКШИРИШ */

        if (!quranData) {

            showReaderError(

                "Қуръони Карим маълумотлари ҳали "
                + "юкланмаган. js/verses.js файли "
                + "жойлаштирилганини текширинг. "
                + "Файл жойлаштирилгандан кейин "
                + "саҳифани қайта юкланг."

            );

            return;

        }


        if (quranData.length !== 114) {

            showReaderError(

                "Қуръон маълумотлар базаси тўлиқ эмас. "
                + "114 та сура мавжудлиги текширилиши керак."

            );

            return;

        }


        const rows = quranData[

            surahNumber - 1

        ];


        if (!validateSurah(rows, surahNumber)) {

            showReaderError(

                surahNames[surahNumber - 1] +

                " сурасининг маълумотлари "
                + "тўлиқ эмас ёки тузилиши нотўғри. "
                + "Манба файлини текширинг."

            );

            return;

        }


        /* ОЯТЛАРНИ ЯРАТИШ */

        const fragment =

            document.createDocumentFragment();


        rows.forEach((row, index) => {

            const card = createVerseCard(

                surahNumber,

                index + 1,

                row

            );

            fragment.append(card);

        });


        /* САҲИФАГА ЖОЙЛАШТИРИШ */

        verseList.replaceChildren(fragment);


        applyTranslationVisibility();

        updateBookmarkCount();

        updateResumeButton();


        requestAnimationFrame(() => {

            if (

                currentSurah === surahNumber &&

                currentAyah === ayahNumber &&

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
       30. СУРА ТАНЛАШ
    ===================================== */

    surahSelect.addEventListener(

        "change",

        () => {

            const selectedSurah = Number(

                surahSelect.value

            );

            readSurah(

                selectedSurah,

                1

            );

        }

    );


    /* =====================================
       31. ОЯТ РАҚАМИ БЎЙИЧА ЎТИШ
    ===================================== */

    function goToSelectedAyah() {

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

            const maxAyah = ayahCounts[

                surahNumber - 1

            ];

            ayahInput.setCustomValidity(

                "1 дан " +

                maxAyah +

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

        goToSelectedAyah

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

                goToSelectedAyah();

            }

        }

    );


    /* =====================================
       32. ПОРА БЎЙИЧА ЎТИШ
    ===================================== */

    juzSelect.addEventListener(

        "change",

        () => {

            const selectedJuz = Number(

                juzSelect.value

            );

            const item = juzStarts.find(

                (entry) => {

                    return entry.juz === selectedJuz;

                }

            );

            if (!item) {

                return;

            }

            readSurah(

                item.surah,

                item.ayah

            );

        }

    );


    /* =====================================
       33. ОЛДИНГИ СУРА
    ===================================== */

    previousButton.addEventListener(

        "click",

        () => {

            if (currentSurah <= 1) {

                return;

            }

            readSurah(

                currentSurah - 1,

                1

            );

        }

    );


    /* =====================================
       34. КЕЙИНГИ СУРА
    ===================================== */

    nextButton.addEventListener(

        "click",

        () => {

            if (currentSurah >= 114) {

                return;

            }

            readSurah(

                currentSurah + 1,

                1

            );

        }

    );


    /* =====================================
       35. ЮҚОРИГА ҚАЙТИШ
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
       36. ҚУРЪОН ОЙНАСИНИ ОЧИШ
    ===================================== */

    function openReader(event) {

        if (event) {

            event.preventDefault();

        }


        const pricingModal =

            document.getElementById(
                "pricingModal"
            );


        if (pricingModal?.open) {

            return;

        }


        const infoModal =

            document.getElementById(
                "infoModal"
            );


        if (infoModal?.open) {

            infoModal.close();

        }


        const mobileMenu =

            document.getElementById(
                "mobileMenu"
            );


        const menuButton =

            document.getElementById(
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


        const searchPanel =

            document.getElementById(
                "searchPanel"
            );


        if (searchPanel) {

            searchPanel.hidden = true;

        }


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
       37. ҚУРЪОН ОЙНАСИНИ ЁПИШ
    ===================================== */

    function closeReader() {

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

            document.body.classList.remove(

                "quran-reader-open"

            );

            clearMessage();

            bookmarkList.hidden = true;

            bookmarksButton.setAttribute(

                "aria-expanded",

                "false"

            );

        }

    );


    /* =====================================
       38. ОЙНА ТАШҚАРИСИНИ БОСИБ ЁПИШ
    ===================================== */

    reader.addEventListener(

        "click",

        (event) => {

            if (event.target !== reader) {

                return;

            }

            const rect = reader.getBoundingClientRect();

            const outside =

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom;

            if (outside) {

                closeReader();

            }

        }

    );


    /* =====================================
       39. АСОСИЙ ЎҚИШ ТУГМАСИ
    ===================================== */

    const readQuranButton = document.getElementById(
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
       40. БАРЧА ҚУРЪОН ҲАВОЛАЛАРИ
    ===================================== */

    const quranLinks = document.querySelectorAll(

        'a[href="#quran"]'

    );


    quranLinks.forEach((link) => {

        link.setAttribute(

            "aria-haspopup",

            "dialog"

        );

        link.setAttribute(

            "aria-controls",

            "qr"

        );

        link.addEventListener(

            "click",

            openReader

        );

    });


    /* =====================================
       41. БРАУЗЕР ОЙНАЛАРИ ЎРТАСИДА
       ХАТЧЎПЛАРНИ ЯНГИЛАШ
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


                    verseList.querySelectorAll(

                        ".qr-save"

                    ).forEach((button) => {

                        const article = button.closest(
                            "article"
                        );

                        if (article) {

                            updateBookmarkButton(

                                button,

                                article.dataset.reference

                            );

                        }

                    });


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

                    updateLastReadButtons();

                    updateResumeButton();

                }

            }


            if (

                event.key ===

                STORAGE_PREFIX + "size"

            ) {

                const savedSize = Number(

                    getStorage(

                        "size",

                        DEFAULT_FONT_SIZE

                    )

                );

                if (Number.isFinite(savedSize)) {

                    fontSize = Math.max(

                        MIN_FONT_SIZE,

                        Math.min(

                            MAX_FONT_SIZE,

                            savedSize

                        )

                    );

                    applyFontSize();

                }

            }

        }

    );


    /* =====================================
       42. БОШЛАНҒИЧ ТЕКШИРУВ
    ===================================== */

    function validateConfiguration() {

        if (surahNames.length !== 114) {

            console.error(

                "Суралар рўйхатида хатолик бор."

            );

            return false;

        }


        if (ayahCounts.length !== 114) {

            console.error(

                "Оятлар сони рўйхатида хатолик бор."

            );

            return false;

        }


        const totalAyahs = ayahCounts.reduce(

            (total, count) => total + count,

            0

        );


        if (totalAyahs !== 6236) {

            console.error(

                "Оятларнинг умумий сони мос келмади."

            );

            return false;

        }


        if (juzStarts.length !== 30) {

            console.error(

                "Поралар рўйхати тўлиқ эмас."

            );

            return false;

        }


        const validJuz = juzStarts.every(

            (item, index) => {

                return (

                    item.juz === index + 1 &&

                    isValidReference(

                        item.surah,

                        item.ayah

                    )

                );

            }

        );


        if (!validJuz) {

            console.error(

                "Поралар рақамида хатолик бор."

            );

            return false;

        }


        return true;

    }


    /* =====================================
       43. МУТОЛАА ТИЗИМИНИ ИШГА ТУШИРИШ
    ===================================== */

    function initializeReader() {

        if (!validateConfiguration()) {

            showReaderError(

                "Қуръон мутолааси созламаларида "
                + "хатолик аниқланди."

            );

            return;

        }


        populateSurahs();

        populateJuz();

        applyFontSize();

        updateBookmarkCount();

        updateResumeButton();

        applyTranslationVisibility();


        const quranData = getQuranData();


        if (!quranData) {

            console.warn(

                "Қуръон маълумотлари топилмади. "
                + "js/verses.js файлини жойлаштиринг."

            );

        } else {

            console.info(

                "Fiqh Media Education — "
                + "Қуръон мутолааси тизими ишга тушди."

            );

            console.info(

                "Юкланган суралар сони:",

                quranData.length

            );

        }

    }


    initializeReader();


    /* =====================================
       FIQH MEDIA EDUCATION
       READER.JS КОДИ ТУГАДИ
    ===================================== */

})();
