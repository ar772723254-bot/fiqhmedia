"use strict";

/* =========================================
   FIQH MEDIA EDUCATION
   ҚУРЪОНИ КАРИМ МАЪЛУМОТЛАРИ
   VERSES.JS
   VERSION 2.0
========================================= */

window.QURAN_DATA = new Array(114).fill(null);

window.verses = window.QURAN_DATA;

window.FiqhQuran = (() => {

    /* =====================================
       01. АСОСИЙ СОЗЛАМАЛАР
    ===================================== */

    const API_BASE =
        "https://quranenc.com/api/v1";

    const TRANSLATION_KEY =
        "uzbek_mansour";

    const TRANSLATION_VERSION =
        "1.0.1";

    const DATABASE_NAME =
        "FiqhMediaQuran";

    const DATABASE_VERSION = 1;

    const STORE_NAME =
        "surahs";

    const TOTAL_SURAHS = 114;

    const TOTAL_AYAHS = 6236;

    const MAX_PARALLEL_REQUESTS = 3;

    const REQUEST_TIMEOUT = 25000;

    const MAX_RETRIES = 3;

    const quranData = window.QURAN_DATA;


    /* =====================================
       02. ОЯТЛАР СОНИ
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
       03. ДАСТУР ҲОЛАТИ
    ===================================== */

    let databasePromise = null;

    let downloadPromise = null;

    let isDownloading = false;

    let loadedSurahs = 0;

    let loadedAyahs = 0;

    let failedSurahs = [];

    const pendingRequests = new Map();


    /* =====================================
       04. ЁРДАМЧИ ФУНКЦИЯЛАР
    ===================================== */

    function wait(milliseconds) {

        return new Promise((resolve) => {

            setTimeout(

                resolve,

                milliseconds

            );

        });

    }


    function isValidSurahNumber(number) {

        return (

            Number.isInteger(number) &&

            number >= 1 &&

            number <= TOTAL_SURAHS

        );

    }


    function getCacheKey(number) {

        return (

            TRANSLATION_KEY +

            "-" +

            TRANSLATION_VERSION +

            "-" +

            number

        );

    }


    /* =====================================
       05. МАЪЛУМОТЛАРНИ ТЕКШИРИШ
    ===================================== */

    function validateSurah(number, rows) {

        if (!isValidSurahNumber(number)) {

            return false;

        }

        if (!Array.isArray(rows)) {

            return false;

        }

        if (

            rows.length !==

            ayahCounts[number - 1]

        ) {

            return false;

        }

        for (

            let index = 0;

            index < rows.length;

            index++

        ) {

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

                typeof row[2] !== "string"

            ) {

                return false;

            }

        }

        return true;

    }


    /* =====================================
       06. БРАУЗЕР МАЪЛУМОТЛАР БАЗАСИ
       INDEXEDDB
    ===================================== */

    function openDatabase() {

        if (databasePromise) {

            return databasePromise;

        }

        databasePromise = new Promise(

            (resolve, reject) => {

                if (!window.indexedDB) {

                    reject(

                        new Error(

                            "IndexedDB мавжуд эмас."

                        )

                    );

                    return;

                }

                const request = indexedDB.open(

                    DATABASE_NAME,

                    DATABASE_VERSION

                );


                request.onupgradeneeded = () => {

                    const database = request.result;

                    if (

                        !database.objectStoreNames.contains(

                            STORE_NAME

                        )

                    ) {

                        database.createObjectStore(

                            STORE_NAME,

                            {

                                keyPath: "id"

                            }

                        );

                    }

                };


                request.onsuccess = () => {

                    const database = request.result;

                    database.onversionchange = () => {

                        database.close();

                        databasePromise = null;

                    };

                    resolve(database);

                };


                request.onerror = () => {

                    reject(request.error);

                };


                request.onblocked = () => {

                    reject(

                        new Error(

                            "Маълумотлар базаси банд."

                        )

                    );

                };

            }

        );

        return databasePromise;

    }


    /* =====================================
       07. САҚЛАНГАН СУРАНИ ЎҚИШ
    ===================================== */

    async function readCachedSurah(number) {

        try {

            const database = await openDatabase();

            return await new Promise(

                (resolve, reject) => {

                    const transaction =

                        database.transaction(

                            STORE_NAME,

                            "readonly"

                        );

                    const store =

                        transaction.objectStore(

                            STORE_NAME

                        );

                    const request = store.get(

                        getCacheKey(number)

                    );


                    request.onsuccess = () => {

                        const record = request.result;

                        if (!record) {

                            resolve(null);

                            return;

                        }

                        if (

                            record.version !==

                            TRANSLATION_VERSION

                        ) {

                            resolve(null);

                            return;

                        }

                        if (

                            !validateSurah(

                                number,

                                record.rows

                            )

                        ) {

                            resolve(null);

                            return;

                        }

                        resolve(record.rows);

                    };


                    request.onerror = () => {

                        reject(request.error);

                    };

                }

            );

        } catch (error) {

            console.warn(

                "Сақланган сура ўқилмади.",

                error

            );

            return null;

        }

    }


    /* =====================================
       08. СУРАНИ БРАУЗЕРГА САҚЛАШ
    ===================================== */

    async function saveCachedSurah(number, rows) {

        if (!validateSurah(number, rows)) {

            return false;

        }

        try {

            const database = await openDatabase();

            return await new Promise(

                (resolve, reject) => {

                    const transaction =

                        database.transaction(

                            STORE_NAME,

                            "readwrite"

                        );


                    const store =

                        transaction.objectStore(

                            STORE_NAME

                        );


                    store.put({

                        id: getCacheKey(number),

                        number: number,

                        version: TRANSLATION_VERSION,

                        source: "QuranEnc.com",

                        translator: "Алоуддин Мансур",

                        savedAt: Date.now(),

                        rows: rows

                    });


                    transaction.oncomplete = () => {

                        resolve(true);

                    };


                    transaction.onerror = () => {

                        reject(transaction.error);

                    };


                    transaction.onabort = () => {

                        reject(transaction.error);

                    };

                }

            );

        } catch (error) {

            console.warn(

                "Сурани қурилмага сақлаб бўлмади.",

                error

            );

            return false;

        }

    }


    /* =====================================
       09. ИНТЕРНЕТДАН МАЪЛУМОТ ОЛИШ
    ===================================== */

    async function fetchJSON(url) {

        const controller = new AbortController();

        const timeout = setTimeout(

            () => {

                controller.abort();

            },

            REQUEST_TIMEOUT

        );


        try {

            const response = await fetch(

                url,

                {

                    method: "GET",

                    mode: "cors",

                    credentials: "omit",

                    headers: {

                        "Accept": "application/json"

                    },

                    signal: controller.signal

                }

            );


            if (!response.ok) {

                throw new Error(

                    "HTTP хатолиги: " +

                    response.status

                );

            }


            return await response.json();

        } finally {

            clearTimeout(timeout);

        }

    }


    /* =====================================
       10. ТАРЖИМА ВЕРСИЯСИНИ ТЕКШИРИШ
    ===================================== */

    let versionCheckPromise = null;


    async function verifyVersion() {

        if (versionCheckPromise) {

            return versionCheckPromise;

        }

        versionCheckPromise = (async () => {

            const data = await fetchJSON(

                API_BASE +

                "/translations/list/uz"

            );

            if (!Array.isArray(data.translations)) {

                throw new Error(

                    "Таржималар рўйхати олинмади."

                );

            }

            const translation =

                data.translations.find(

                    (item) => {

                        return item.key ===

                            TRANSLATION_KEY;

                    }

                );


            if (!translation) {

                throw new Error(

                    "Алоуддин Мансур таржимаси топилмади."

                );

            }


            if (

                String(translation.version) !==

                TRANSLATION_VERSION

            ) {

                throw new Error(

                    "Таржиманинг янги версияси мавжуд. " +

                    "Дастурни янгилаш керак."

                );

            }

            return true;

        })();


        try {

            return await versionCheckPromise;

        } catch (error) {

            versionCheckPromise = null;

            throw error;

        }

    }


    /* =====================================
       11. СУРАНИ QURANENC ДАН ЮКЛАШ
    ===================================== */

    async function downloadSurah(number) {

        if (!isValidSurahNumber(number)) {

            throw new Error(

                "Сура рақами нотўғри."

            );

        }


        await verifyVersion();


        const url =

            API_BASE +

            "/translation/sura/" +

            TRANSLATION_KEY +

            "/" +

            number;


        const data = await fetchJSON(url);


        if (!Array.isArray(data.result)) {

            throw new Error(

                "Сура маълумотлари топилмади."

            );

        }


        const expectedCount = ayahCounts[

            number - 1

        ];


        if (data.result.length !== expectedCount) {

            throw new Error(

                number +

                "-сурадаги оятлар сони мос эмас."

            );

        }


        const rows = data.result.map(

            (item, index) => {

                const surahNumber = Number(

                    item.sura

                );

                const ayahNumber = Number(

                    item.aya

                );


                if (surahNumber !== number) {

                    throw new Error(

                        "Сура рақами мос келмади."

                    );

                }


                if (ayahNumber !== index + 1) {

                    throw new Error(

                        "Оятлар кетма-кетлиги бузилган."

                    );

                }


                if (

                    typeof item.arabic_text !== "string"

                ) {

                    throw new Error(

                        "Арабча матн мавжуд эмас."

                    );

                }


                if (

                    typeof item.translation !== "string"

                ) {

                    throw new Error(

                        "Таржима мавжуд эмас."

                    );

                }


                const footnotes =

                    item.footnotes ?? "";


                if (typeof footnotes !== "string") {

                    throw new Error(

                        "Изоҳ маълумоти нотўғри."

                    );

                }


                /*
                   Асл матнлар ўзгартирилмайди.
                */

                return [

                    item.arabic_text,

                    item.translation,

                    footnotes

                ];

            }

        );


        if (!validateSurah(number, rows)) {

            throw new Error(

                "Сура текширувдан ўтмади."

            );

        }


        return rows;

    }


    /* =====================================
       12. ЮКЛАШ ХАТОЛИГИДА ҚАЙТА УРИНИШ
    ===================================== */

    async function downloadWithRetry(number) {

        let lastError = null;


        for (

            let attempt = 1;

            attempt <= MAX_RETRIES;

            attempt++

        ) {

            try {

                return await downloadSurah(

                    number

                );

            } catch (error) {

                lastError = error;


                if (

                    error.message.includes(

                        "янги версияси"

                    )

                ) {

                    throw error;

                }


                if (attempt < MAX_RETRIES) {

                    await wait(

                        1000 * attempt

                    );

                }

            }

        }


        throw lastError || new Error(

            "Сурани юклаб бўлмади."

        );

    }


    /* =====================================
       13. ЮКЛАНГАН СУРАЛАРНИ ҲИСОБЛАШ
    ===================================== */

    function updateStatistics() {

        loadedSurahs = 0;

        loadedAyahs = 0;


        quranData.forEach((rows, index) => {

            if (

                validateSurah(

                    index + 1,

                    rows

                )

            ) {

                loadedSurahs++;

                loadedAyahs += rows.length;

            }

        });


        const percent = Math.round(

            loadedSurahs /

            TOTAL_SURAHS *

            100

        );


        return {

            loadedSurahs,

            loadedAyahs,

            totalSurahs: TOTAL_SURAHS,

            totalAyahs: TOTAL_AYAHS,

            percent,

            isComplete:

                loadedSurahs === TOTAL_SURAHS &&

                loadedAyahs === TOTAL_AYAHS

        };

    }


    /* =====================================
       14. БИТТА СУРАНИ ОЛИШ
    ===================================== */

    async function loadSurah(number) {

        number = Number(number);


        if (!isValidSurahNumber(number)) {

            throw new Error(

                "Сура рақами нотўғри."

            );

        }


        /*
           Аввал тезкор хотира текширилади.
        */

        if (

            validateSurah(

                number,

                quranData[number - 1]

            )

        ) {

            return quranData[number - 1];

        }


        /*
           Бир хил сурани бир вақтда
           икки марта юклашнинг олдини олиш.
        */

        if (pendingRequests.has(number)) {

            return pendingRequests.get(number);

        }


        const promise = (async () => {

            /*
               Қурилмадаги сақланган нусха.
            */

            const cached = await readCachedSurah(

                number

            );


            if (cached) {

                quranData[number - 1] = cached;

                updateStatistics();

                updateDownloadUI();

                return cached;

            }


            /*
               Интернетдан янги нусха олиш.
            */

            const rows = await downloadWithRetry(

                number

            );


            quranData[number - 1] = rows;


            await saveCachedSurah(

                number,

                rows

            );


            updateStatistics();

            updateDownloadUI();


            return rows;

        })();


        pendingRequests.set(

            number,

            promise

        );


        try {

            return await promise;

        } finally {

            pendingRequests.delete(number);

        }

    }


    /* =====================================
       15. ЮКЛАШ ҲОЛАТИНИ КЎРСАТИШ
    ===================================== */

    function updateDownloadUI() {

        const progress = document.getElementById(

            "quranDownloadProgress"

        );


        const status = document.getElementById(

            "quranDownloadStatus"

        );


        const button = document.getElementById(

            "quranDownloadButton"

        );


        if (!progress || !status || !button) {

            return;

        }


        const percent = Math.round(

            loadedSurahs /

            TOTAL_SURAHS *

            100

        );


        progress.value = loadedSurahs;

        progress.max = TOTAL_SURAHS;


        if (

            loadedSurahs === TOTAL_SURAHS &&

            loadedAyahs === TOTAL_AYAHS

        ) {

            status.textContent =

                "✓ 114 сура ва 6 236 оят юкланди.";

            button.textContent =

                "✓ Барча суралар юкланган";

            button.disabled = true;

            progress.hidden = false;

            return;

        }


        if (isDownloading) {

            progress.hidden = false;

            status.textContent =

                "Юкланмоқда: " +

                loadedSurahs +

                " / " +

                TOTAL_SURAHS +

                " сура · " +

                percent +

                "%";

            button.textContent =

                "Юкланмоқда…";

            button.disabled = true;

            return;

        }


        if (failedSurahs.length > 0) {

            status.textContent =

                loadedSurahs +

                " та сура юкланди. " +

                failedSurahs.length +

                " та сурани қайта юклаш керак.";

            button.textContent =

                "Қайта юклаш";

            button.disabled = false;

            progress.hidden = false;

            return;

        }


        status.textContent =

            loadedSurahs +

            " та сура хотирада мавжуд.";

        button.textContent =

            "Барча сураларни юклаш";

        button.disabled = false;

        progress.hidden = loadedSurahs === 0;

    }


    /* =====================================
       16. БАРЧА 114 СУРАНИ ЮКЛАШ
    ===================================== */

    async function loadAllSurahs() {

        if (downloadPromise) {

            return downloadPromise;

        }


        downloadPromise = (async () => {

            isDownloading = true;

            failedSurahs = [];

            updateStatistics();

            updateDownloadUI();


            const queue = [];


            for (

                let number = 1;

                number <= TOTAL_SURAHS;

                number++

            ) {

                if (

                    !validateSurah(

                        number,

                        quranData[number - 1]

                    )

                ) {

                    queue.push(number);

                }

            }


            let nextIndex = 0;


            async function worker() {

                while (nextIndex < queue.length) {

                    const number = queue[nextIndex];

                    nextIndex++;


                    try {

                        await loadSurah(number);

                    } catch (error) {

                        failedSurahs.push(number);

                        console.warn(

                            number +

                            "-сура юкланмади.",

                            error

                        );

                    }


                    updateDownloadUI();

                }

            }


            const workers = [];


            for (

                let index = 0;

                index < MAX_PARALLEL_REQUESTS;

                index++

            ) {

                workers.push(worker());

            }


            await Promise.all(workers);


            return updateStatistics();

        })();


        try {

            return await downloadPromise;

        } finally {

            isDownloading = false;

            downloadPromise = null;

            updateStatistics();

            updateDownloadUI();

        }

    }


    /* =====================================
       17. ҚУРЪОН ОЙНАСИГА ЮКЛАШ
       ТУГМАСИНИ ҚЎШИШ
    ===================================== */

    function createDownloadPanel(reader) {

        if (

            document.getElementById(

                "quranDownloadPanel"

            )

        ) {

            return;

        }


        const aside = reader.querySelector(

            "aside"

        );


        if (!aside) {

            return;

        }


        const panel = document.createElement(

            "div"

        );


        panel.id = "quranDownloadPanel";


        Object.assign(panel.style, {

            display: "flex",

            flexDirection: "column",

            alignItems: "stretch",

            gap: "10px",

            width: "100%",

            paddingTop: "12px",

            marginTop: "8px",

            borderTop:

                "1px solid var(--border)"

        });


        const button = document.createElement(

            "button"

        );


        button.id = "quranDownloadButton";

        button.type = "button";

        button.textContent =

            "Барча сураларни юклаш";


        Object.assign(button.style, {

            width: "fit-content",

            maxWidth: "100%",

            background: "#17594e",

            color: "#ffffff",

            borderRadius: "14px",

            padding: "12px 18px"

        });


        const progress = document.createElement(

            "progress"

        );


        progress.id = "quranDownloadProgress";

        progress.max = TOTAL_SURAHS;

        progress.value = 0;

        progress.hidden = true;


        progress.setAttribute(

            "aria-label",

            "Қуръон сураларининг юкланиш ҳолати"

        );


        Object.assign(progress.style, {

            width: "100%",

            height: "10px",

            accentColor: "#17594e"

        });


        const status = document.createElement(

            "small"

        );


        status.id = "quranDownloadStatus";

        status.setAttribute(

            "aria-live",

            "polite"

        );


        status.style.color =

            "var(--text-muted)";


        const note = document.createElement(

            "small"

        );


        note.textContent =

            "Юкланган суралар браузер хотирасига "
            + "сақланади. Браузер маълумотлари "
            + "тозаланса, қайта юклаш талаб этилади.";


        note.style.color =

            "var(--text-muted)";


        button.addEventListener(

            "click",

            async () => {

                try {

                    await loadAllSurahs();

                } catch (error) {

                    status.textContent =

                        "Юклашда хатолик юз берди.";

                    console.error(error);

                }

            }

        );


        panel.append(

            button,

            progress,

            status,

            note

        );


        aside.append(panel);


        updateStatistics();

        updateDownloadUI();

    }


    /* =====================================
       18. ТАНЛАНГАН СУРАНИ АВТОМАТИК
       ЮКЛАШ ВА ЎҚИШ ОЙНАСИГА УЛАШ
    ===================================== */

    let activeRequestId = 0;


    async function ensureSelectedSurah() {

        const reader = document.getElementById(

            "qr"

        );


        if (!reader || !reader.open) {

            return;

        }


        const select = document.getElementById(

            "qrSurahSelect"

        );


        const verseList = document.getElementById(

            "qrVerseList"

        );


        const goButton = document.getElementById(

            "qrGoButton"

        );


        if (!select || !verseList || !goButton) {

            return;

        }


        const number = Number(select.value);


        if (!isValidSurahNumber(number)) {

            return;

        }


        /*
           Агар сура аввалдан юкланган бўлса,
           reader.js уни мустақил чиқаради.
        */

        if (

            validateSurah(

                number,

                quranData[number - 1]

            )

        ) {

            return;

        }


        /*
           Такрорий юклаш хабарини чеклаш.
        */

        if (

            verseList.querySelector(

                '[data-loading-surah="' +

                number +

                '"]'

            )

        ) {

            return;

        }


        const requestId = ++activeRequestId;


        const article = document.createElement(

            "article"

        );


        article.dataset.loadingSurah =

            String(number);


        const heading = document.createElement(

            "h3"

        );


        heading.textContent =

            "Қуръони Карим";


        const message = document.createElement(

            "p"

        );


        message.textContent =

            number +

            "-сура юкланмоқда. "
            + "Илтимос, бир оз кутинг…";


        const loading = document.createElement(

            "progress"

        );


        loading.setAttribute(

            "aria-label",

            "Сура юкланмоқда"

        );


        loading.style.width = "100%";

        loading.style.accentColor = "#17594e";


        article.append(

            heading,

            message,

            loading

        );


        verseList.replaceChildren(article);


        try {

            await loadSurah(number);


            if (

                requestId !== activeRequestId ||

                !reader.open ||

                Number(select.value) !== number

            ) {

                return;

            }


            /*
               Юкланган сурани reader.js орқали
               қайта чизиш.
            */

            goButton.click();

        } catch (error) {

            if (

                requestId !== activeRequestId ||

                !reader.open ||

                Number(select.value) !== number

            ) {

                return;

            }


            article.replaceChildren();


            const errorTitle =

                document.createElement("h3");


            errorTitle.textContent =

                "Сурани юклаб бўлмади";


            const errorMessage =

                document.createElement("p");


            if (

                error.message.includes(

                    "янги версияси"

                )

            ) {

                errorMessage.textContent =

                    error.message;

            } else {

                errorMessage.textContent =

                    "Интернет алоқасини текширинг "
                    + "ва қайта уриниб кўринг.";

            }


            const retryButton =

                document.createElement("button");


            retryButton.type = "button";

            retryButton.textContent =

                "Қайта юклаш";


            retryButton.addEventListener(

                "click",

                () => {

                    delete article.dataset.loadingSurah;

                    ensureSelectedSurah();

                }

            );


            article.append(

                errorTitle,

                errorMessage,

                retryButton

            );


            console.error(

                "Қуръон сурасини юклаш хатоси:",

                error

            );

        }

    }


    /* =====================================
       19. МУТОЛАА ОЙНАСИНИ КУЗАТИШ
    ===================================== */

    function connectReader() {

        const reader = document.getElementById(

            "qr"

        );


        const verseList = document.getElementById(

            "qrVerseList"

        );


        if (!reader || !verseList) {

            console.warn(

                "reader.js ҳали ишга тушмаган."

            );

            return;

        }


        if (reader.dataset.quranConnected === "true") {

            return;

        }


        reader.dataset.quranConnected = "true";


        createDownloadPanel(reader);


        /*
           Сура ёки оят ўзгарганда
           маълумотларни текшириш.
        */

        const verseObserver = new MutationObserver(

            () => {

                if (reader.open) {

                    ensureSelectedSurah();

                }

            }

        );


        verseObserver.observe(

            verseList,

            {

                childList: true

            }

        );


        /*
           Мутолаа ойнаси очилганда
           керакли сурани юклаш.
        */

        const dialogObserver = new MutationObserver(

            () => {

                if (reader.open) {

                    ensureSelectedSurah();

                } else {

                    activeRequestId++;

                }

            }

        );


        dialogObserver.observe(

            reader,

            {

                attributes: true,

                attributeFilter: ["open"]

            }

        );


        if (reader.open) {

            ensureSelectedSurah();

        }

    }


    /* =====================================
       20. САҚЛАНГАН СУРАЛАРНИ ТИКЛАШ
    ===================================== */

    async function restoreCachedSurahs() {

        try {

            const database = await openDatabase();


            const records = await new Promise(

                (resolve, reject) => {

                    const transaction =

                        database.transaction(

                            STORE_NAME,

                            "readonly"

                        );


                    const store =

                        transaction.objectStore(

                            STORE_NAME

                        );


                    const request = store.getAll();


                    request.onsuccess = () => {

                        resolve(request.result);

                    };


                    request.onerror = () => {

                        reject(request.error);

                    };

                }

            );


            records.forEach((record) => {

                if (

                    record.version !==

                    TRANSLATION_VERSION

                ) {

                    return;

                }


                if (

                    record.id !==

                    getCacheKey(record.number)

                ) {

                    return;

                }


                if (

                    validateSurah(

                        record.number,

                        record.rows

                    )

                ) {

                    quranData[record.number - 1] =

                        record.rows;

                }

            });


            updateStatistics();

            updateDownloadUI();


            console.info(

                "Қурилмадан тикланган суралар:",

                loadedSurahs

            );

        } catch (error) {

            console.warn(

                "Қурилма хотирасини ўқиб бўлмади.",

                error

            );

        }

    }


    /* =====================================
       21. ДАСТУРНИ ИШГА ТУШИРИШ
    ===================================== */

    async function initialize() {

        const total = ayahCounts.reduce(

            (sum, count) => {

                return sum + count;

            },

            0

        );


        if (

            ayahCounts.length !== TOTAL_SURAHS ||

            total !== TOTAL_AYAHS

        ) {

            console.error(

                "Сура ёки оятлар сони нотўғри."

            );

            return;

        }


        connectReader();


        await restoreCachedSurahs();


        console.info(

            "Fiqh Media Education — "
            + "Қуръон маълумотлар тизими ишга тушди."

        );

    }


    if (document.readyState === "complete") {

        initialize();

    } else {

        window.addEventListener(

            "load",

            initialize,

            {

                once: true

            }

        );

    }


    /* =====================================
       22. ТАШҚИ БОШҚАРУВ ФУНКЦИЯЛАРИ
    ===================================== */

    return {

        loadSurah,

        loadAllSurahs,

        getStatistics: updateStatistics,

        getData() {

            return quranData;

        },

        getFailedSurahs() {

            return [...failedSurahs];

        },

        getVersion() {

            return TRANSLATION_VERSION;

        }

    };

})();


/* =========================================
   FIQH MEDIA EDUCATION
   VERSES.JS КОДИ ТУГАДИ
========================================= */
