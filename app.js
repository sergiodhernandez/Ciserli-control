// --- UPDATE CONFIGURATION ---
// Reemplaza esta URL con la ruta cruda de tu archivo en GitHub:
const UPDATE_CONFIG_URL = "https://raw.githubusercontent.com/sergiodhernandez/Ciserli-control/main/update.json";

// --- GOOGLE SHEETS SYNC CONFIGURATION ---
// Reemplaza esta URL con la URL de tu aplicación web publicada en Google Apps Script
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxdYsr2NLAnbORnGuwrbw99r45x5KMvlYSePau17WaXnKM0VKsUfrJ5HAc-1KJz_hAL/exec";

// --- CITAS ROMÁNTICAS PARA CITLALI ---
const BEAUTIFUL_QUOTES = [
    "Eres la casualidad más hermosa que ha llegado a mi vida, Citlali.",
    "En cada fase de la luna, y en cada latido de mi corazón, te elijo a ti.",
    "Tu sonrisa es mi parte favorita de cada uno de mis días.",
    "Haces que mi mundo sea infinitamente más bello con solo existir.",
    "Te amo no solo por lo que eres, sino por lo feliz que me haces al estar a tu lado.",
    "Eres mi sol, mi luna y cada una de las estrellas en mi cielo.",
    "Cada segundo a tu lado es un regalo que agradezco con toda el alma.",
    "No hay distancia, ni tiempo, ni espacio que pueda medir cuánto te amo.",
    "A tu lado, Citlali, cualquier rincón del mundo se siente como estar en casa.",
    "Eres el amor de mi vida y el sueño más hermoso del que no quiero despertar.",
    "Amarte es la decisión más fácil y maravillosa que he tomado.",
    "Mi lugar favorito en el universo entero siempre será a tu lado.",
    "Eres mi presente más brillante, mi futuro y mi felicidad entera.",
    "Gracias por colmar mis días de tanta luz, ternura y alegría infinita.",
    "De todas las maravillas creadas en este planeta, tú siempre serás mi favorita.",
    "Tu amor es el faro que ilumina mis días más oscuros.",
    "Cada vez que te miro, confirmo que eres todo lo que siempre soñé.",
    "Eres la melodía que hace que mi vida suene perfecta.",
    "Mi amor por ti crece con cada respiración, Citlali.",
    "Eres mi refugio seguro, mi paz y mi eterna felicidad.",
    "No hay nada más hermoso en este mundo que ver tu sonrisa iluminando el día.",
    "Eres el motivo de mis mejores pensamientos y de mis suspiros más profundos.",
    "A tu lado aprendí el verdadero significado de la palabra felicidad.",
    "Eres mi hoy, mi mañana y el amor de todas mis vidas.",
    "Tu ternura y dulzura son el alimento de mi alma.",
    "Eres la luz que disipa toda la neblina en mi mente.",
    "Caminar de tu mano es el viaje más hermoso que he emprendido.",
    "En tu mirada encuentro toda la calma que mi corazón necesita.",
    "Te amo con una fuerza que no conoce límites ni fronteras.",
    "Eres la pieza que faltaba para completar el rompecabezas de mi vida.",
    "Agradezco a la vida cada día por haberte puesto en mi camino.",
    "Tu voz es la canción más hermosa que mis oídos podrían escuchar.",
    "Eres mi inspiración diaria, el motor que me impulsa a ser mejor.",
    "Estar contigo es como vivir en una eterna primavera.",
    "Tu amor me da la fuerza para enfrentar cualquier tormenta.",
    "En tus abrazos encuentro el único lugar donde quiero quedarme para siempre.",
    "Eres mi compañera, mi cómplice y mi amor eterno.",
    "Tu presencia llena de magia y color cada rincón de mi existencia.",
    "Eres mi deseo cumplido en cada estrella fugaz.",
    "Cada día te amo un poco más de lo que te amaba ayer.",
    "Eres el tesoro más valioso que la vida me ha regalado.",
    "A tu lado, el tiempo vuela pero los recuerdos se quedan para siempre.",
    "Tu dulzura hace que la vida sea infinitamente más bella.",
    "Eres mi hogar, el lugar al que siempre quiero regresar.",
    "En tu corazón encontré el refugio perfecto para el mío.",
    "Tu amor es el mejor regalo que jamás he recibido.",
    "Eres la razón por la que mi corazón late con tanta alegría.",
    "A tu lado cada instante se convierte en una obra de arte.",
    "Eres mi sueño hecho realidad, Citlali.",
    "Te amo con todo mi ser, con cada fibra de mi corazón.",
    "Tu amor me envuelve y me llena de una paz incomparable.",
    "Eres la casualidad más bonita y el acierto más grande de mi vida.",
    "En el cielo de mi vida, tú eres la estrella que más brilla.",
    "No hay palabras suficientes para expresar cuánto te amo y te admiro.",
    "Eres el latido constante que le da ritmo a mi vida.",
    "A tu lado he descubierto lo hermoso que es el amor verdadero.",
    "Eres el calor que abriga mi alma en los días más fríos.",
    "Tu mirada tiene el poder de sanar cualquier tristeza en mí.",
    "Te elegiría a ti una y mil veces en esta y en cualquier otra vida.",
    "Eres la inspiración detrás de cada una de mis sonrisas.",
    "Tu amor me hace sentir que puedo lograr lo imposible.",
    "Eres mi felicidad de todos los días, mi amor eterno.",
    "En el libro de mi vida, tú eres el capítulo más hermoso.",
    "Cada beso tuyo es un poema escrito en mis labios.",
    "Eres el rayo de sol que ilumina mi mañana cada día.",
    "A tu lado el mundo entero se ve más brillante y hermoso.",
    "Tu amor es la magia que transforma la rutina en poesía.",
    "Eres el pensamiento más dulce de todos mis días.",
    "En tus brazos el mundo exterior deja de existir.",
    "Te amo por cómo eres cuando estás conmigo y por cómo me haces sentir.",
    "Eres mi amor platónico hecho realidad en el mundo real.",
    "Tu presencia le da un sentido único a mi vida.",
    "Eres mi norte, mi guía y mi destino final.",
    "A tu lado cada día es una nueva aventura llena de amor.",
    "Eres la persona que llena mi alma de felicidad absoluta.",
    "Tu amor es el faro que me guía a puerto seguro.",
    "Eres el sueño del que nunca quiero despertar.",
    "Te amo más de lo que las palabras pueden llegar a describir.",
    "A tu lado el silencio es cómodo y las palabras son música.",
    "Eres mi complemento perfecto, mi alma gemela.",
    "Tu amor es el motor que le da fuerza a mis días.",
    "Eres mi persona favorita en todo el universo.",
    "A tu lado he aprendido a ver la belleza en los detalles más pequeños.",
    "Eres la melodía de fondo que acompaña mis días más felices.",
    "Tu sonrisa es el sol que derrite cualquier hielo en mi corazón.",
    "Te amo de una forma tan pura que el tiempo no podrá marchitar.",
    "Eres mi compañera de camino, mi amor y mi vida entera.",
    "A tu lado he encontrado mi verdadero hogar.",
    "Eres la poesía más bella que el destino ha escrito para mí.",
    "Tu amor llena mi vida de un aroma de felicidad eterna.",
    "Eres la luz que guía mis pasos en los caminos más difíciles.",
    "Te amo con la locura de un niño y la certeza de un adulto.",
    "A tu lado la vida es un viaje lleno de magia y sonrisas.",
    "Eres el refugio donde mi corazón descansa en paz.",
    "Tu mirada es la ventana por la que asomo a mi felicidad.",
    "Eres el regalo más hermoso que el universo me ha concedido.",
    "Te amo en cada detalle, en cada mirada y en cada palabra.",
    "A tu lado el amor se siente fácil, natural y eterno.",
    "Eres mi sol en días nublados y mi estrella en noches oscuras.",
    "Mi amor por ti es un viaje que comienza en el 'para siempre'.",
    "Eres la casualidad más linda que el destino planeó para mí.",
    "En tu mirada se refleja el universo entero que quiero explorar contigo.",
    "A tu lado he descubierto que la felicidad no es un destino, sino un camino que recorro contigo.",
    "Tu amor es la música que hace bailar a mi corazón todos los días.",
    "Eres mi principio, mi fin y el amor más grande de toda mi vida."
];

// --- ROMANTIC QUOTES & SPLASH SCREEN SYSTEM ---
function displayRandomQuotes(withFade = false) {
    const dashboardQuoteEl = document.getElementById('dashboard-love-quote');
    if (!dashboardQuoteEl) return;
    const quotesSource = (appState.quotes && appState.quotes.length > 0) ? appState.quotes : BEAUTIFUL_QUOTES;
    if (quotesSource.length === 0) return;

    if (withFade) {
        dashboardQuoteEl.style.opacity = '0';
        dashboardQuoteEl.style.transform = 'translateY(4px)';
        dashboardQuoteEl.style.transition = 'opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
        setTimeout(() => {
            const randomIdx = Math.floor(Math.random() * quotesSource.length);
            dashboardQuoteEl.textContent = quotesSource[randomIdx];
            dashboardQuoteEl.style.opacity = '1';
            dashboardQuoteEl.style.transform = 'translateY(0)';
        }, 200);
    } else {
        const randomIdx = Math.floor(Math.random() * quotesSource.length);
        dashboardQuoteEl.textContent = quotesSource[randomIdx];
    }
}

function initQuotesAndSplash() {
    const splashQuoteEl = document.getElementById('splash-quote');
    const splashScreenEl = document.getElementById('splash-screen');

    const quotesSource = (appState.quotes && appState.quotes.length > 0) ? appState.quotes : BEAUTIFUL_QUOTES;
    if (quotesSource.length > 0) {
        const randomIdx1 = Math.floor(Math.random() * quotesSource.length);
        if (splashQuoteEl) {
            splashQuoteEl.textContent = quotesSource[randomIdx1];
        }
    }

    displayRandomQuotes();

    const quoteCard = document.getElementById('quote-card-interactive');
    if (quoteCard) {
        quoteCard.style.cursor = 'pointer';
        quoteCard.title = 'Toca para leer otra dedicatoria';
        quoteCard.addEventListener('click', () => {
            displayRandomQuotes(true);
        });
    }

    if (splashScreenEl) {
        setTimeout(() => {
            splashScreenEl.classList.add('fade-out');
        }, 3500);
    }
}

// --- STATE MANAGEMENT ---
let appState = {
    settings: {
        cycleLength: 28,
        periodLength: 4
    },
    logs: {},      // Format: { "YYYY-MM-DD": { flow: 'light'|'medium'|'heavy'|'none', symptoms: [], mood: '', notes: '' } }
    cycles: [
        { startDate: "2026-10-07", endDate: "2026-10-10" }
    ],
    quotes: []     // Frases dinámicas obtenidas desde Google Sheets
};

// Current view state
let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth(); // 0-11
let selectedDateStr = "";

// UI Elements
const els = {
    tabs: document.querySelectorAll('.nav-tab'),
    sections: document.querySelectorAll('.app-section'),
    cycleDayLabel: document.getElementById('cycle-day-label'),
    cyclePhaseLabel: document.getElementById('cycle-phase-label'),
    countdownText: document.getElementById('countdown-text'),
    fertilityStatus: document.getElementById('fertility-status'),
    statusRing: document.querySelector('.status-ring'),
    ringFill: document.querySelector('.ring-fill'),
    btnTogglePeriod: document.getElementById('btn-toggle-period'),
    togglePeriodText: document.getElementById('toggle-period-text'),
    btnLogSymptoms: document.getElementById('btn-log-symptoms'),
    summaryAvgCycle: document.getElementById('summary-avg-cycle'),
    summaryAvgPeriod: document.getElementById('summary-avg-period'),
    summaryNextDate: document.getElementById('summary-next-date'),

    // Calendar
    calendarTitle: document.getElementById('calendar-title'),
    calendarDays: document.getElementById('calendar-days'),
    btnPrevMonth: document.getElementById('btn-prev-month'),
    btnNextMonth: document.getElementById('btn-next-month'),

    // History
    historyList: document.getElementById('history-list'),

    // Settings
    inputCycleLength: document.getElementById('input-cycle-length'),
    inputPeriodLength: document.getElementById('input-period-length'),
    btnSaveSettings: document.getElementById('btn-save-settings'),
    btnExport: document.getElementById('btn-export'),
    fileImport: document.getElementById('file-import'),
    btnCheckUpdate: document.getElementById('btn-check-update'),

    // Log Modal
    logModal: document.getElementById('log-modal'),
    modalDatePicker: document.getElementById('modal-date-picker'),
    flowButtons: document.querySelectorAll('.flow-btn'),
    symptomCheckboxes: document.querySelectorAll('input[name="symptom"]'),
    moodRadios: document.querySelectorAll('input[name="mood"]'),
    modalNotes: document.getElementById('modal-notes'),
    btnSaveLog: document.getElementById('btn-save-log'),
    btnDeleteLog: document.getElementById('btn-delete-log'),
    btnCloseModal: document.getElementById('btn-close-modal'),

    // Toast
    toast: document.getElementById('toast-notification'),

    // Mirror
    mirrorVideo: document.getElementById('mirror-video'),
    mirrorPlaceholder: document.getElementById('mirror-placeholder'),
    btnToggleMirror: document.getElementById('btn-toggle-mirror'),
    mirrorRingLight: document.getElementById('mirror-ring-light'),
    ringButtons: document.querySelectorAll('.ring-btn'),

    // Google Sheets Sync
    syncStatus: document.getElementById('sync-status'),
    syncText: document.getElementById('sync-text'),

    // Optimizer
    optimizePermissionCard: document.getElementById('optimize-permission-card'),
    btnRequestOptimizePermission: document.getElementById('btn-request-optimize-permission'),
    optimizeScore: document.getElementById('optimize-score'),
    optimizeStatus: document.getElementById('optimize-status'),
    optimizeRingFill: document.getElementById('optimize-ring-fill'),
    btnForceStop: document.getElementById('btn-force-stop'),
    btnClearCache: document.getElementById('btn-clear-cache'),
    btnRescanOptimize: document.getElementById('btn-rescan-optimize'),
    optimizeScanLoading: document.getElementById('optimize-scan-loading'),
    optimizeScanCurrent: document.getElementById('optimize-scan-current'),
    optimizeResultsCard: document.getElementById('optimize-results-card'),
    optimizeTotalCache: document.getElementById('optimize-total-cache'),
    optimizeTotalApps: document.getElementById('optimize-total-apps'),
    optimizeLastTime: document.getElementById('optimize-last-time'),
    optimizeAppsList: document.getElementById('optimize-apps-list')
};

// --- TIMEZONE-SAFE DATE UTILITIES ---
function getTodayLocalDateStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function parseLocalDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function formatLocalDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function addDays(dateStr, days) {
    const date = parseLocalDate(dateStr);
    date.setDate(date.getDate() + days);
    return formatLocalDate(date);
}

function diffDays(dateStr1, dateStr2) {
    const d1 = parseLocalDate(dateStr1);
    const d2 = parseLocalDate(dateStr2);
    const diffTime = d2.getTime() - d1.getTime();
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

function getMonthName(monthIndex) {
    const months = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];
    return months[monthIndex];
}

function formatDateSpanish(dateStr) {
    const date = parseLocalDate(dateStr);
    const day = date.getDate();
    const month = getMonthName(date.getMonth());
    const year = date.getFullYear();
    return `${day} de ${month}, ${year}`;
}

function isPeriodActiveOnDate(dateStr) {
    if (appState.cycles.length === 0) return false;
    const lastCycle = appState.cycles[0];
    const daysSinceStart = diffDays(lastCycle.startDate, dateStr);

    if (daysSinceStart < 0) return false;

    if (dateStr <= lastCycle.endDate) {
        return true;
    }

    const defaultLength = appState.settings.periodLength;
    if (daysSinceStart < defaultLength) {
        for (let i = 1; i <= daysSinceStart; i++) {
            const checkDate = addDays(lastCycle.startDate, i);
            if (appState.logs[checkDate] && appState.logs[checkDate].flow === 'none') {
                return false;
            }
        }
        return true;
    }

    return false;
}

// --- LOCAL STORAGE & DATA STATE ---
function loadState() {
    try {
        const savedSettings = localStorage.getItem('luna_settings');
        const savedLogs = localStorage.getItem('luna_logs');
        const savedCycles = localStorage.getItem('luna_cycles');
        const savedQuotes = localStorage.getItem('luna_quotes');

        if (savedSettings) appState.settings = JSON.parse(savedSettings);
        if (savedLogs) appState.logs = JSON.parse(savedLogs);
        if (savedCycles) appState.cycles = JSON.parse(savedCycles);
        if (savedQuotes) appState.quotes = JSON.parse(savedQuotes);

        // Asegurar que el último ciclo registrado duró 4 días
        if (appState.cycles && appState.cycles.length > 0) {
            if (appState.cycles[0].startDate === '2026-10-07') {
                appState.cycles[0].endDate = '2026-10-10';
            }
        }
        if (appState.settings) {
            appState.settings.periodLength = 4;
        }
    } catch (e) {
        console.error("localStorage reading failed:", e);
    }

    if (!appState.quotes) {
        appState.quotes = [];
    }

    // Verify virtual cat settings
    if (!appState.settings.cat) {
        appState.settings.cat = {
            enabled: true,
            overlayEnabled: false,
            skin: 'patched',
            size: 'medium',
            hideInGames: false,
            needs: { hunger: 80, happiness: 80, hygiene: 80, energy: 80, lastDecay: Date.now() },
            accessories: { hat: false, bow: false, glasses: false }
        };
    } else {
        if (appState.settings.cat.hideInGames === undefined) appState.settings.cat.hideInGames = false;
        if (!appState.settings.cat.needs) {
            appState.settings.cat.needs = { hunger: 80, happiness: 80, hygiene: 80, energy: 80, lastDecay: Date.now() };
        }
        if (!appState.settings.cat.accessories) {
            appState.settings.cat.accessories = { hat: false, bow: false, glasses: false };
        }
    }

    // Auto-update cycles based on logged flow if clean
    try {
        rebuildCyclesFromLogs(false);
    } catch (e) {
        console.error("rebuildCyclesFromLogs failed:", e);
    }
}

function saveState() {
    try {
        localStorage.setItem('luna_settings', JSON.stringify(appState.settings));
        localStorage.setItem('luna_logs', JSON.stringify(appState.logs));
        localStorage.setItem('luna_cycles', JSON.stringify(appState.cycles));
        localStorage.setItem('luna_quotes', JSON.stringify(appState.quotes || []));
    } catch (e) {
        console.error("localStorage writing failed:", e);
    }

    syncQuotesToAndroid();
    saveToGoogleSheet();
}// Rebuild cycles list from symptom logs where flow is registered
function rebuildCyclesFromLogs(triggerSave = true) {
    // 1. Gather all logged dates with active flow
    const flowDates = Object.keys(appState.logs)
        .filter(dateStr => appState.logs[dateStr].flow && appState.logs[dateStr].flow !== 'none')
        .sort();

    if (flowDates.length === 0) {
        if (triggerSave) {
            appState.cycles = [];
            saveState();
        }
        return;
    }

    // 2. Group contiguous dates (allow a gap of up to 3 days for light spotting / uneven flow)
    const newCycles = [];
    let currentCycle = null;

    for (let i = 0; i < flowDates.length; i++) {
        const dateStr = flowDates[i];
        if (!currentCycle) {
            currentCycle = { startDate: dateStr, endDate: dateStr };
        } else {
            const gap = diffDays(currentCycle.endDate, dateStr);
            if (gap <= 4) { // within 3 days (e.g. diff is 4 days means 3 days empty between them)
                currentCycle.endDate = dateStr;
            } else {
                newCycles.push(currentCycle);
                currentCycle = { startDate: dateStr, endDate: dateStr };
            }
        }
    }
    if (currentCycle) {
        newCycles.push(currentCycle);
    }

    // Update cycles in state
    appState.cycles = newCycles.sort((a, b) => b.startDate.localeCompare(a.startDate)); // Newest first

    if (triggerSave) {
        saveState();
    }
}

// --- CYCLE PREDICTION MATHEMATICS ---
function getAverages() {
    let cycleLength = appState.settings.cycleLength;
    let periodLength = appState.settings.periodLength;

    // Calculate actual average cycle lengths from history
    // We need at least 2 cycles to calculate the gap between start dates
    if (appState.cycles.length >= 2) {
        let cycleSum = 0;
        let count = 0;
        // Cycles are sorted newest first
        for (let i = 0; i < appState.cycles.length - 1; i++) {
            const daysBetween = diffDays(appState.cycles[i + 1].startDate, appState.cycles[i].startDate);
            // Ignore outliers (e.g., missed period gap > 60 days, or double log < 15 days)
            if (daysBetween >= 15 && daysBetween <= 60) {
                cycleSum += daysBetween;
                count++;
            }
        }
        if (count > 0) {
            cycleLength = Math.round(cycleSum / count);
        }
    }

    // Calculate average duration of period flow
    if (appState.cycles.length >= 1) {
        let periodSum = 0;
        let count = 0;
        for (const cycle of appState.cycles) {
            const duration = diffDays(cycle.startDate, cycle.endDate) + 1;
            if (duration >= 1 && duration <= 12) {
                periodSum += duration;
                count++;
            }
        }
        if (count > 0) {
            periodLength = Math.round(periodSum / count);
        }
    }

    return { cycleLength, periodLength };
}

// Predicts dates for future periods, fertile windows and ovulation days.
function getCalculatedWindows() {
    const { cycleLength, periodLength } = getAverages();
    const predictions = {
        periods: [],        // ranges { start, end }
        fertileWindows: [], // ranges { start, end }
        ovulations: [],     // exact dates
        avgCycle: cycleLength,
        avgPeriod: periodLength,
        nextPeriodStartDate: null
    };

    if (appState.cycles.length === 0) return predictions;

    // Start predictions from the most recent period start date
    const lastStart = appState.cycles[0].startDate;

    // Predict next 4 cycles
    for (let i = 1; i <= 4; i++) {
        const nextStart = addDays(lastStart, cycleLength * i);
        const nextEnd = addDays(nextStart, periodLength - 1);

        // Ovulation is usually 14 days before the next cycle starts
        const ovulation = addDays(nextStart, -14);
        // Fertile window is 5 days before ovulation plus the ovulation day itself (6 days total)
        const fertileStart = addDays(ovulation, -5);
        const fertileEnd = ovulation;

        predictions.periods.push({ start: nextStart, end: nextEnd });
        predictions.ovulations.push(ovulation);
        predictions.fertileWindows.push({ start: fertileStart, end: fertileEnd });

        if (i === 1) {
            predictions.nextPeriodStartDate = nextStart;
        }
    }

    return predictions;
}

// --- TOAST NOTIFICATION ---
function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    setTimeout(() => {
        els.toast.classList.remove('show');
    }, 2500);
}

// --- TABS & NAVIGATION ---
function setupNavigation() {
    els.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-target');

            // Toggle tab active class
            els.tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Toggle sections active class
            els.sections.forEach(sec => {
                sec.classList.remove('active');
                if (sec.id === target) {
                    sec.classList.add('active');
                }
            });

            // Smooth scroll to top when changing tab
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Stop mirror if switching away from mirror section
            if (target !== 'section-mirror') {
                stopMirror();
            }

            // Section-specific re-render
            if (target === 'section-calendar') {
                renderCalendar();
            } else if (target === 'section-history') {
                renderHistory();
            } else if (target === 'section-dashboard') {
                updateDashboard();
            } else if (target === 'section-mirror') {
                updateBackgroundLight();
            } else if (target === 'section-optimize') {
                initOptimizeView();
            }
        });
    });
}

// --- MIRROR SYSTEM ---
let mirrorStream = null;
let isMirrorOn = false;

function updateBackgroundLight() {
    const body = document.body;
    if (!body) return;

    body.classList.remove('ring-active-white', 'ring-active-warm');

    const mirrorSection = document.getElementById('section-mirror');
    const isMirrorTabActive = mirrorSection && mirrorSection.classList.contains('active');

    if (isMirrorTabActive) {
        const activeBtn = document.querySelector('.ring-btn.active');
        const mode = activeBtn ? activeBtn.getAttribute('data-mode') : 'off';

        if (mode === 'white') {
            body.classList.add('ring-active-white');
        } else if (mode === 'warm') {
            body.classList.add('ring-active-warm');
        }
    }
}

function startMirror() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
            .then(stream => {
                mirrorStream = stream;
                els.mirrorVideo.srcObject = stream;
                els.mirrorVideo.style.display = "block";
                els.mirrorPlaceholder.style.display = "none";
                isMirrorOn = true;
                els.btnToggleMirror.innerHTML = `
                    <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="5" width="14" height="14" rx="3"></rect>
                    </svg>
                    <span id="btn-toggle-mirror-text">Apagar Espejo</span>`;
                els.btnToggleMirror.className = "action-btn danger";
                updateBackgroundLight();
            })
            .catch(err => {
                console.error("Error al acceder a la cámara:", err);
                alert("No se pudo acceder a la cámara. Asegúrate de otorgar los permisos necesarios.");
            });
    } else {
        alert("Tu dispositivo no soporta el acceso a la cámara en esta versión.");
    }
}

function stopMirror() {
    if (mirrorStream) {
        mirrorStream.getTracks().forEach(track => track.stop());
        mirrorStream = null;
    }
    els.mirrorVideo.srcObject = null;
    els.mirrorVideo.style.display = "none";
    els.mirrorPlaceholder.style.display = "flex";
    isMirrorOn = false;
    els.btnToggleMirror.innerHTML = `
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 7l-7 5 7 5V7z"></path>
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
        </svg>
        <span id="btn-toggle-mirror-text">Encender Espejo</span>`;
    els.btnToggleMirror.className = "action-btn gold-full";
    updateBackgroundLight();
}

function setupMirror() {
    if (!els.btnToggleMirror) return;

    els.btnToggleMirror.addEventListener('click', () => {
        if (isMirrorOn) {
            stopMirror();
        } else {
            startMirror();
        }
    });

    els.ringButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            els.ringButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const mode = btn.getAttribute('data-mode');
            els.mirrorRingLight.className = "mirror-ring-light"; // reset
            if (mode === 'white') {
                els.mirrorRingLight.classList.add('mode-white');
            } else if (mode === 'warm') {
                els.mirrorRingLight.classList.add('mode-warm');
            }
            updateBackgroundLight();
        });
    });
}

// --- DASHBOARD DISPLAY ---
function updateDashboard() {
    const todayStr = getTodayLocalDateStr();
    const averages = getAverages();

    // Update summary values
    els.summaryAvgCycle.textContent = `${averages.cycleLength} días`;
    els.summaryAvgPeriod.textContent = `${averages.periodLength} días`;

    const predictions = getCalculatedWindows();
    if (predictions.nextPeriodStartDate) {
        const dateParts = predictions.nextPeriodStartDate.split('-');
        els.summaryNextDate.textContent = `${dateParts[2]}/${dateParts[1]}`;
    } else {
        els.summaryNextDate.textContent = '--/--';
    }

    // Handle status ring display
    if (appState.cycles.length === 0) {
        // No logs
        els.cycleDayLabel.textContent = "Día --";
        els.cyclePhaseLabel.textContent = "Sin Registros";
        els.countdownText.innerHTML = "Presiona abajo para iniciar tu primer período.";
        els.fertilityStatus.textContent = "Fase Desconocida";
        els.fertilityStatus.className = "fertility-pill";
        els.statusRing.className = "status-ring";
        els.ringFill.style.strokeDashoffset = "534"; // Empty progress

        els.btnTogglePeriod.className = "action-btn";
        els.togglePeriodText.textContent = "Iniciar Período Hoy";
        return;
    }

    // Check if period is active today
    const lastCycle = appState.cycles[0];
    const isPeriodActive = isPeriodActiveOnDate(todayStr);

    // Calculate current cycle day
    // A cycle starts on cycleStartDate. Day 1 is cycleStartDate.
    const daysSinceStart = diffDays(lastCycle.startDate, todayStr);

    let cycleDayNum = daysSinceStart + 1;
    let cyclePhase = "Fase Folicular";
    let countdownText = "";
    let fertilityPillText = "Fertilidad Baja";
    let fertilityClass = "";
    let ringColorClass = "";

    // Ring progress calculation
    let progressPercent = 0;

    if (isPeriodActive) {
        // 1. Period Phase
        cyclePhase = "Período";
        countdownText = `Día ${cycleDayNum} del período en curso.`;
        fertilityPillText = "Fertilidad Muy Baja";
        fertilityClass = "period";
        ringColorClass = "period-active";
        progressPercent = Math.min(1, cycleDayNum / Math.max(averages.periodLength, appState.settings.periodLength));
    } else {
        // Calculate phases and countdown based on cycle rules
        progressPercent = (daysSinceStart % averages.cycleLength) / averages.cycleLength;
        if (progressPercent < 0) progressPercent = 0;

        // Find if today lies in predicted fertile window or ovulation day
        const predictedOvulation = addDays(lastCycle.startDate, averages.cycleLength - 14);
        const fertileStart = addDays(predictedOvulation, -5);
        const fertileEnd = predictedOvulation;

        if (todayStr === predictedOvulation) {
            cyclePhase = "Ovulación";
            countdownText = "Día de ovulación estimado. Probabilidad de fertilidad máxima.";
            fertilityPillText = "Ovulación Hoy";
            fertilityClass = "ovulation";
            ringColorClass = "fertile-active";
        } else if (todayStr >= fertileStart && todayStr <= fertileEnd) {
            cyclePhase = "Fase Fértil";
            const daysToOv = diffDays(todayStr, predictedOvulation);
            countdownText = `Ventana fértil activa. Ovulación estimada en ${daysToOv} ${daysToOv === 1 ? 'día' : 'días'}.`;
            fertilityPillText = "Fertilidad Alta";
            fertilityClass = "fertile";
            ringColorClass = "fertile-active";
        } else if (todayStr > predictedOvulation) {
            cyclePhase = "Fase Lútea";
            const nextStart = addDays(lastCycle.startDate, averages.cycleLength);
            const daysToNext = diffDays(todayStr, nextStart);
            countdownText = `Faltan ${daysToNext} ${daysToNext === 1 ? 'día' : 'días'} para tu próximo período.`;
            fertilityPillText = "Fertilidad Baja";
            fertilityClass = "";
            ringColorClass = "";
        } else {
            cyclePhase = "Fase Folicular";
            const predictedOv = addDays(lastCycle.startDate, averages.cycleLength - 14);
            const daysToFertile = diffDays(todayStr, addDays(predictedOv, -5));
            countdownText = `Fase folicular. Ventana fértil inicia en ${daysToFertile} ${daysToFertile === 1 ? 'día' : 'días'}.`;
            fertilityPillText = "Fertilidad Baja";
            fertilityClass = "";
            ringColorClass = "";
        }
    }

    // Update labels
    els.cycleDayLabel.textContent = `Día ${cycleDayNum}`;
    els.cyclePhaseLabel.textContent = cyclePhase;
    els.countdownText.textContent = countdownText;

    els.fertilityStatus.textContent = fertilityPillText;
    els.fertilityStatus.className = `fertility-pill ${fertilityClass}`;
    els.statusRing.className = `status-ring ${ringColorClass}`;

    // Update progress ring stroke-dashoffset (circumference = 2 * Math.PI * 85 = 534)
    const dashoffset = Math.max(0, Math.min(534, 534 - (534 * progressPercent)));
    els.ringFill.style.strokeDashoffset = dashoffset;

    // Update Quick Action button text
    if (isPeriodActive) {
        els.btnTogglePeriod.className = "action-btn period-active";
        els.togglePeriodText.textContent = "Terminar Período Hoy";
    } else {
        els.btnTogglePeriod.className = "action-btn";
        els.togglePeriodText.textContent = "Iniciar Período Hoy";
    }
}

// Quick action: start/end period today
els.btnTogglePeriod.addEventListener('click', () => {
    const todayStr = getTodayLocalDateStr();

    if (appState.cycles.length > 0) {
        const lastCycle = appState.cycles[0];
        const isPeriodActive = isPeriodActiveOnDate(todayStr);

        if (isPeriodActive) {
            // End period: fill in flow for all days from lastCycle.startDate to todayStr
            const daysCount = diffDays(lastCycle.startDate, todayStr);
            for (let i = 0; i <= daysCount; i++) {
                const date = addDays(lastCycle.startDate, i);
                if (!appState.logs[date]) {
                    appState.logs[date] = { flow: 'medium', symptoms: [], mood: '', notes: '' };
                } else if (!appState.logs[date].flow || appState.logs[date].flow === 'none') {
                    appState.logs[date].flow = 'medium';
                }
            }
            // Mark tomorrow as flow: 'none' to stop auto-extension
            const tomorrowStr = addDays(todayStr, 1);
            if (!appState.logs[tomorrowStr]) {
                appState.logs[tomorrowStr] = { flow: 'none', symptoms: [], mood: '', notes: '' };
            } else {
                appState.logs[tomorrowStr].flow = 'none';
            }
            showToast("Período finalizado.");
            rebuildCyclesFromLogs();
            updateDashboard();
            return;
        }
    }

    // Start period: log medium flow for today
    if (!appState.logs[todayStr]) {
        appState.logs[todayStr] = { flow: 'none', symptoms: [], mood: '', notes: '' };
    }
    appState.logs[todayStr].flow = 'medium';

    showToast("¡Período iniciado hoy!");
    rebuildCyclesFromLogs();
    updateDashboard();
});

els.btnLogSymptoms.addEventListener('click', () => {
    openLogModal(getTodayLocalDateStr());
});

// --- CALENDAR RENDERING ---
function renderCalendar() {
    // Clean days grid
    els.calendarDays.innerHTML = "";

    // Display Title
    els.calendarTitle.textContent = `${getMonthName(currentMonth)} ${currentYear}`;

    // Calculate calendar dates
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // Day of week (0-6)
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate(); // Total days in this month
    const prevMonthTotalDays = new Date(currentYear, currentMonth, 0).getDate();

    const todayStr = getTodayLocalDateStr();
    const predictions = getCalculatedWindows();

    // Render Previous Month's trailing days
    for (let i = firstDayIndex; i > 0; i--) {
        const dayNum = prevMonthTotalDays - i + 1;
        const cell = document.createElement('div');
        cell.className = "calendar-day-cell other-month";
        cell.textContent = dayNum;
        els.calendarDays.appendChild(cell);
    }

    // Render Current Month days
    for (let day = 1; day <= totalDays; day++) {
        const cellMonth = String(currentMonth + 1).padStart(2, '0');
        const cellDay = String(day).padStart(2, '0');
        const dateStr = `${currentYear}-${cellMonth}-${cellDay}`;

        const cell = document.createElement('div');
        cell.className = "calendar-day-cell";
        cell.textContent = day;

        // Highlight states

        // 1. Check if today
        if (dateStr === todayStr) {
            cell.classList.add('today');
        }

        // 2. Check if logged period day (symptom flow is registered)
        const dayLog = appState.logs[dateStr];
        const hasLoggedFlow = dayLog && dayLog.flow && dayLog.flow !== 'none';

        if (hasLoggedFlow) {
            cell.classList.add('period');
        }

        // 3. If no logged period, check if predicted period day
        if (!hasLoggedFlow) {
            const isPredicted = predictions.periods.some(p => dateStr >= p.start && dateStr <= p.end);
            if (isPredicted) {
                cell.classList.add('predicted-period');
            }
        }

        // 4. Check if ovulation day prediction
        const isOvulation = predictions.ovulations.includes(dateStr);
        if (isOvulation) {
            cell.classList.add('ovulation');
        }

        // 5. Check if fertile window prediction (excluding ovulation day to differentiate)
        if (!isOvulation) {
            const isFertile = predictions.fertileWindows.some(fw => dateStr >= fw.start && dateStr <= fw.end);
            if (isFertile) {
                cell.classList.add('fertile');
            }
        }

        // 6. Dot indicator for logged symptoms/moods/notes
        const hasExtraLogs = dayLog && (
            (dayLog.symptoms && dayLog.symptoms.length > 0) ||
            dayLog.mood ||
            (dayLog.notes && dayLog.notes.trim() !== "")
        );
        if (hasExtraLogs) {
            cell.classList.add('has-log');
        }

        // Click action: open modal
        cell.addEventListener('click', () => {
            openLogModal(dateStr);
        });

        els.calendarDays.appendChild(cell);
    }
}

// Calendar Month Navigation
els.btnPrevMonth.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

els.btnNextMonth.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});


// --- MODAL SYMPTOMS LOGGER ---
function openLogModal(dateStr) {
    selectedDateStr = dateStr;
    els.modalDatePicker.value = dateStr;

    // Reset inputs
    els.flowButtons.forEach(btn => btn.classList.remove('active'));
    els.symptomCheckboxes.forEach(cb => cb.checked = false);
    els.moodRadios.forEach(r => r.checked = false);
    els.modalNotes.value = "";

    // Load existing data if available
    const dayLog = appState.logs[dateStr];
    if (dayLog) {
        // Flow
        const activeFlow = dayLog.flow || 'none';
        const flowBtn = document.querySelector(`.flow-btn[data-flow="${activeFlow}"]`);
        if (flowBtn) flowBtn.classList.add('active');

        // Symptoms
        if (dayLog.symptoms) {
            dayLog.symptoms.forEach(sym => {
                const cb = document.querySelector(`input[name="symptom"][value="${sym}"]`);
                if (cb) cb.checked = true;
            });
        }

        // Mood
        if (dayLog.mood) {
            const radio = document.querySelector(`input[name="mood"][value="${dayLog.mood}"]`);
            if (radio) radio.checked = true;
        }

        // Notes
        els.modalNotes.value = dayLog.notes || "";

        // Show delete button
        els.btnDeleteLog.style.display = "block";
    } else {
        // Select 'none' flow by default
        const defaultBtn = document.querySelector('.flow-btn[data-flow="none"]');
        if (defaultBtn) defaultBtn.classList.add('active');

        // Hide delete button
        els.btnDeleteLog.style.display = "none";
    }

    // Open modal backdrop
    els.logModal.classList.add('active');
}

// Close Modal
function closeModal() {
    els.logModal.classList.remove('active');
}

els.btnCloseModal.addEventListener('click', closeModal);
els.logModal.addEventListener('click', (e) => {
    if (e.target === els.logModal) closeModal();
});

// Date picker change listener
els.modalDatePicker.addEventListener('change', (e) => {
    if (e.target.value) {
        openLogModal(e.target.value);
    }
});

// Flow selector click
els.flowButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        els.flowButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Save Log
els.btnSaveLog.addEventListener('click', () => {
    const activeFlowBtn = document.querySelector('.flow-btn.active');
    const flowVal = activeFlowBtn ? activeFlowBtn.getAttribute('data-flow') : 'none';

    const loggedSymptoms = [];
    els.symptomCheckboxes.forEach(cb => {
        if (cb.checked) loggedSymptoms.push(cb.value);
    });

    const activeMoodRadio = document.querySelector('input[name="mood"]:checked');
    const moodVal = activeMoodRadio ? activeMoodRadio.value : '';

    const notesVal = els.modalNotes.value;

    // Save to state
    appState.logs[selectedDateStr] = {
        flow: flowVal,
        symptoms: loggedSymptoms,
        mood: moodVal,
        notes: notesVal
    };

    rebuildCyclesFromLogs();
    closeModal();
    showToast("¡Registro guardado!");

    // Re-render
    updateDashboard();
    if (els.sections[1].classList.contains('active')) { // Calendar tab
        renderCalendar();
    }
});

// Delete Log
els.btnDeleteLog.addEventListener('click', () => {
    if (confirm("¿Seguro que deseas eliminar el registro de este día?")) {
        if (appState.logs[selectedDateStr]) {
            delete appState.logs[selectedDateStr];
            rebuildCyclesFromLogs();
            closeModal();
            showToast("Registro eliminado.");

            // Re-render
            updateDashboard();
            if (els.sections[1].classList.contains('active')) {
                renderCalendar();
            }
        }
    }
});


// --- CYCLE HISTORY LIST ---
function renderHistory() {
    els.historyList.innerHTML = "";

    if (appState.cycles.length === 0) {
        els.historyList.innerHTML = `<div class="empty-state">No hay períodos registrados aún. Usa el botón "Iniciar Período Hoy" o toca un día en el calendario para registrar.</div>`;
        return;
    }

    // Cycles list is sorted newest first. Let's render them.
    for (let i = 0; i < appState.cycles.length; i++) {
        const cycle = appState.cycles[i];

        // Calculate cycle length if we have a next (chronologically prior, meaning index i-1) cycle
        let cycleDurationText = "Calculando...";
        if (i > 0) {
            const nextCycleStart = appState.cycles[i - 1].startDate;
            const daysCount = diffDays(cycle.startDate, nextCycleStart);
            cycleDurationText = `${daysCount} días`;
        } else if (appState.cycles.length === 1) {
            cycleDurationText = `${appState.settings.cycleLength} días (estimado)`;
        } else {
            cycleDurationText = `Ciclo actual`;
        }

        const periodDuration = diffDays(cycle.startDate, cycle.endDate) + 1;

        const card = document.createElement('div');
        card.className = "history-item-card";

        card.innerHTML = `
            <div class="history-header">
                <div class="history-dates">
                    <span>${formatDateShort(cycle.startDate)}</span>
                    <span class="arrow">&rarr;</span>
                    <span>${formatDateShort(cycle.endDate)}</span>
                </div>
                <div class="history-badge">${periodDuration} ${periodDuration === 1 ? 'día' : 'días'}</div>
            </div>
            <div class="history-stats">
                <span>Duración del ciclo: <strong>${cycleDurationText}</strong></span>
            </div>
        `;
        els.historyList.appendChild(card);
    }
}

function formatDateShort(dateStr) {
    const d = parseLocalDate(dateStr);
    return `${d.getDate()} ${getMonthName(d.getMonth()).substring(0, 3)}.`;
}


// --- CONFIGURACIÓN & SETTINGS ---
els.btnSaveSettings.addEventListener('click', () => {
    const cycleL = parseInt(els.inputCycleLength.value);
    const periodL = parseInt(els.inputPeriodLength.value);

    if (isNaN(cycleL) || cycleL < 20 || cycleL > 45) {
        alert("La duración del ciclo debe estar entre 20 y 45 días.");
        return;
    }
    if (isNaN(periodL) || periodL < 2 || periodL > 12) {
        alert("La duración del período debe estar entre 2 y 12 días.");
        return;
    }

    appState.settings.cycleLength = cycleL;
    appState.settings.periodLength = periodL;

    saveState();
    showToast("Configuración guardada.");
    updateDashboard();
});

// Load Settings UI on startup
function loadSettingsUI() {
    els.inputCycleLength.value = appState.settings.cycleLength;
    els.inputPeriodLength.value = appState.settings.periodLength;
}

// Data Export (si existe en DOM)
if (els.btnExport) {
    els.btnExport.addEventListener('click', () => {
        const dataStr = JSON.stringify(appState, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `luna-backup-${getTodayLocalDateStr()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Copia de seguridad descargada.");
    });
}

// Data Import (si existe en DOM)
if (els.fileImport) {
    els.fileImport.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (evt) {
            try {
                const imported = JSON.parse(evt.target.result);
                if (imported.settings && imported.logs && imported.cycles) {
                    appState = imported;
                    saveState();
                    loadSettingsUI();
                    updateDashboard();
                    renderHistory();
                    showToast("Copia importada con éxito.");
                    els.fileImport.value = "";
                } else {
                    alert("El archivo no tiene el formato correcto.");
                }
            } catch (err) {
                alert("Error al procesar el archivo JSON.");
            }
        };
        reader.readAsText(file);
    });
}



// Check Updates manual trigger
els.btnCheckUpdate.addEventListener('click', () => {
    checkForUpdates(true);
});


// --- UPDATE SYSTEM ---
function checkForUpdates(isManual = false) {
    if (window.AndroidApp) {
        const localVersionCode = window.AndroidApp.getAppVersionCode();
        const localVersionName = window.AndroidApp.getAppVersionName();
        console.log("Versión local (Code):", localVersionCode);

        fetch(UPDATE_CONFIG_URL + "?t=" + Date.now())
            .then(res => {
                if (!res.ok) throw new Error("Error al consultar actualizaciones");
                return res.json();
            })
            .then(data => {
                if (data && data.versionCode > localVersionCode) {
                    showUpdateModal(data);
                } else {
                    if (isManual) {
                        showToast(`¡Estás al día! Versión: v${localVersionName}`);
                    }
                }
            })
            .catch(err => {
                console.log("No se pudo verificar actualización (sin internet o URL inválida):", err);
                if (isManual) {
                    alert("No se pudo verificar la actualización. Revisa tu conexión a internet.");
                }
            });
    } else {
        if (isManual) {
            showToast("Buscar actualizaciones solo funciona dentro de la app Android.");
        }
    }
}

function showUpdateModal(updateData) {
    const updateModal = document.getElementById('update-modal');
    const updateVersionLabel = document.getElementById('update-version-label');
    const updateWhatsnewLabel = document.getElementById('update-whatsnew-label');
    const btnDownloadUpdate = document.getElementById('btn-download-update');
    const btnCloseUpdateModal = document.getElementById('btn-close-update-modal');
    const btnCloseUpdateAction = document.getElementById('btn-close-update-action');

    if (!updateModal || !updateVersionLabel || !updateWhatsnewLabel || !btnDownloadUpdate) return;

    updateVersionLabel.textContent = `v${updateData.versionName} (Build ${updateData.versionCode})`;
    updateWhatsnewLabel.textContent = updateData.whatsNew || "Mejoras generales y correcciones de errores.";

    btnDownloadUpdate.onclick = () => {
        if (window.AndroidApp && window.AndroidApp.downloadApk) {
            window.AndroidApp.downloadApk(updateData.apkUrl);
        } else if (window.AndroidApp && window.AndroidApp.openInBrowser) {
            window.AndroidApp.openInBrowser(updateData.apkUrl);
        } else {
            window.open(updateData.apkUrl, "_blank");
        }
        updateModal.classList.remove('active');
    };

    const closeHandlers = [btnCloseUpdateModal, btnCloseUpdateAction];
    closeHandlers.forEach(btn => {
        if (btn) {
            btn.onclick = () => {
                updateModal.classList.remove('active');
            };
        }
    });

    updateModal.classList.add('active');
}


// --- GOOGLE SHEETS SYNC SYSTEM ---
function updateSyncStatus(status, text) {
    if (!els.syncStatus || !els.syncText) return;
    els.syncStatus.className = "sync-status-badge " + status;
    els.syncText.textContent = text;
}

function fetchFromGoogleSheet() {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL === "TU_URL_DE_GOOGLE_SHEETS_AQUI") {
        updateSyncStatus("error", "URL sin configurar");
        return;
    }

    updateSyncStatus("loading", "Sincronizando...");

    fetch(GOOGLE_SHEET_URL)
        .then(response => {
            if (!response.ok) throw new Error("Error en la respuesta de red");
            return response.json();
        })
        .then(data => {
            if (data && data.appState) {
                // Actualizar estado local
                const previousCat = appState.settings.cat;
                appState.settings = data.appState.settings || appState.settings;
                if (previousCat) {
                    appState.settings.cat = previousCat;
                } else if (!appState.settings.cat) {
                    appState.settings.cat = {
                        enabled: true,
                        overlayEnabled: false,
                        skin: 'patched',
                        size: 'medium'
                    };
                }
                appState.logs = data.appState.logs || appState.logs;
                appState.cycles = data.appState.cycles || appState.cycles;
                appState.quotes = data.quotes || [];

                // Guardar copia local en caché
                try {
                    localStorage.setItem('luna_settings', JSON.stringify(appState.settings));
                    localStorage.setItem('luna_logs', JSON.stringify(appState.logs));
                    localStorage.setItem('luna_cycles', JSON.stringify(appState.cycles));
                    localStorage.setItem('luna_quotes', JSON.stringify(appState.quotes));
                } catch (e) {
                    console.error("localStorage writing failed:", e);
                }
                syncQuotesToAndroid();

                // Reconstruir ciclos y actualizar UI
                rebuildCyclesFromLogs(false);
                updateDashboard();
                loadSettingsUI();
                displayRandomQuotes();

                const calendarActive = document.getElementById('section-calendar').classList.contains('active');
                const historyActive = document.getElementById('section-history').classList.contains('active');
                if (calendarActive) renderCalendar();
                if (historyActive) renderHistory();

                updateSyncStatus("success", "Sincronizado");
            } else {
                throw new Error("Formato de respuesta incorrecto");
            }
        })
        .catch(err => {
            console.error("Error al sincronizar con Google Sheets:", err);
            updateSyncStatus("error", "Error de conexión");
        });
}

function saveToGoogleSheet() {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL === "TU_URL_DE_GOOGLE_SHEETS_AQUI") {
        return;
    }

    updateSyncStatus("loading", "Guardando...");

    const payload = {
        action: "saveState",
        state: {
            settings: appState.settings,
            logs: appState.logs,
            cycles: appState.cycles
        }
    };

    // Enviamos el contenido como text/plain para evitar solicitudes preflight OPTIONS de CORS en Google Sheets
    fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Content-Type': 'text/plain'
        },
        body: JSON.stringify(payload)
    })
        .then(response => {
            if (!response.ok) throw new Error("Error al guardar");
            return response.json();
        })
        .then(data => {
            if (data && data.status === "success") {
                updateSyncStatus("success", "Sincronizado");
            } else {
                throw new Error(data.message || "Guardado fallido");
            }
        })
        .catch(err => {
            console.error("Error al guardar en Google Sheets:", err);
            updateSyncStatus("error", "Error de guardado");
        });
}

// --- VIRTUAL CAT SYSTEM (IN-APP & NATIVE OVERLAY) ---
class CatAudio {
    static playMeow() {
        try {
            // Síntesis acústica de formantes felinos de alta fidelidad:
            // Genera un maullido natural, tierno y realista sin artefactos robóticos.
            this.playSynthesizedMeow();
        } catch (e) {
            console.warn("Error en reproducción de maullido:", e);
        }
    }

    static playPurr(duration = 3.0) {
        try {
            if (this.currentPurr) {
                try { this.currentPurr.pause(); } catch (err) { }
            }
            const audio = new Audio('purr.ogg');
            this.currentPurr = audio;
            audio.loop = true;
            audio.play().then(() => {
                const fadeTime = 500;
                const stopTime = duration * 1000;
                setTimeout(() => {
                    if (this.currentPurr !== audio) return;
                    let volume = 1.0;
                    const fadeInterval = setInterval(() => {
                        if (this.currentPurr !== audio) {
                            clearInterval(fadeInterval);
                            return;
                        }
                        volume -= 0.1;
                        if (volume <= 0) {
                            clearInterval(fadeInterval);
                            audio.pause();
                            if (this.currentPurr === audio) {
                                this.currentPurr = null;
                            }
                        } else {
                            audio.volume = volume;
                        }
                    }, fadeTime / 10);
                }, stopTime - fadeTime);
            }).catch(e => {
                console.warn("Failed to play local purr.ogg, falling back to Web Audio synthesis:", e);
                this.playSynthesizedPurr(duration);
            });
        } catch (e) {
            console.warn("Audio constructor failed, falling back to Web Audio synthesis:", e);
            this.playSynthesizedPurr(duration);
        }
    }

    static getContext() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    static playSynthesizedMeow() {
        try {
            const ctx = this.getContext();
            const now = ctx.currentTime;

            // 1. Osciladores vocales naturales (Frecuencia fundamental F0 + armónicos cálidos)
            const oscFundamental = ctx.createOscillator();
            const oscHarmonic1 = ctx.createOscillator();
            const oscHarmonic2 = ctx.createOscillator();

            oscFundamental.type = 'sine';
            oscHarmonic1.type = 'sine';
            oscHarmonic2.type = 'sine';

            // Contorno de tono felino realista: ataque suave (~370Hz) -> ascenso tierno (~680Hz) -> caída suave (~340Hz)
            const pitchEnvelope = [
                { t: 0, f: 370 },
                { t: 0.08, f: 520 },
                { t: 0.22, f: 680 },
                { t: 0.44, f: 530 },
                { t: 0.62, f: 430 },
                { t: 0.74, f: 340 }
            ];

            oscFundamental.frequency.setValueAtTime(pitchEnvelope[0].f, now);
            oscHarmonic1.frequency.setValueAtTime(pitchEnvelope[0].f * 2, now);
            oscHarmonic2.frequency.setValueAtTime(pitchEnvelope[0].f * 3, now);

            for (let i = 1; i < pitchEnvelope.length; i++) {
                const pt = pitchEnvelope[i];
                oscFundamental.frequency.exponentialRampToValueAtTime(pt.f, now + pt.t);
                oscHarmonic1.frequency.exponentialRampToValueAtTime(pt.f * 2, now + pt.t);
                oscHarmonic2.frequency.exponentialRampToValueAtTime(pt.f * 3, now + pt.t);
            }

            // 2. Micro-vibrato laríngeo natural (5.2 Hz)
            const vibrato = ctx.createOscillator();
            const vibratoGain = ctx.createGain();
            vibrato.type = 'sine';
            vibrato.frequency.setValueAtTime(5.2, now);
            vibratoGain.gain.setValueAtTime(0, now);
            vibratoGain.gain.linearRampToValueAtTime(8, now + 0.20);
            vibratoGain.gain.linearRampToValueAtTime(2, now + 0.65);
            vibrato.connect(oscFundamental.frequency);
            vibrato.connect(oscHarmonic1.frequency);

            // 3. Filtros formantes del tracto vocal (transición de maullido: /m/ -> /i/ -> /a/ -> /u/)
            const formant1 = ctx.createBiquadFilter();
            formant1.type = 'bandpass';
            formant1.Q.setValueAtTime(2.6, now);
            formant1.frequency.setValueAtTime(500, now);
            formant1.frequency.exponentialRampToValueAtTime(1050, now + 0.22);
            formant1.frequency.exponentialRampToValueAtTime(450, now + 0.65);

            const formant2 = ctx.createBiquadFilter();
            formant2.type = 'bandpass';
            formant2.Q.setValueAtTime(3.2, now);
            formant2.frequency.setValueAtTime(1550, now);
            formant2.frequency.exponentialRampToValueAtTime(2400, now + 0.22);
            formant2.frequency.exponentialRampToValueAtTime(1150, now + 0.65);

            // 4. Saturación suave analógica (WaveShaper cálido sin distorsión áspera)
            const shaper = ctx.createWaveShaper();
            const nSamples = 256;
            const curve = new Float32Array(nSamples);
            for (let i = 0; i < nSamples; ++i) {
                const x = (i * 2) / nSamples - 1;
                curve[i] = (3 * x - x * x * x) / 2; // compresión suave
            }
            shaper.curve = curve;
            shaper.oversample = '2x';

            // 5. Filtro de suavizado (elimina estridencias y frecuencias agudas no deseadas)
            const smoothing = ctx.createBiquadFilter();
            smoothing.type = 'lowpass';
            smoothing.frequency.setValueAtTime(3400, now);

            // Ganancias de mezcla armónica
            const gFund = ctx.createGain();
            gFund.gain.value = 0.70;
            const gHarm1 = ctx.createGain();
            gHarm1.gain.value = 0.25;
            const gHarm2 = ctx.createGain();
            gHarm2.gain.value = 0.08;

            oscFundamental.connect(gFund);
            oscHarmonic1.connect(gHarm1);
            oscHarmonic2.connect(gHarm2);

            const mixGain = ctx.createGain();
            gFund.connect(mixGain);
            gHarm1.connect(mixGain);
            gHarm2.connect(mixGain);
            mixGain.connect(shaper);

            // Ruteo de formantes paralelos
            shaper.connect(formant1);
            shaper.connect(formant2);

            const formantsOut = ctx.createGain();
            formant1.connect(formantsOut);
            formant2.connect(formantsOut);
            formantsOut.connect(smoothing);

            // Envolvente de volumen (ataque natural y decaimiento suave de aire)
            const masterGain = ctx.createGain();
            smoothing.connect(masterGain);
            masterGain.connect(ctx.destination);

            masterGain.gain.setValueAtTime(0.0001, now);
            masterGain.gain.linearRampToValueAtTime(0.22, now + 0.08); // ataque suave
            masterGain.gain.setValueAtTime(0.22, now + 0.22);
            masterGain.gain.exponentialRampToValueAtTime(0.12, now + 0.45);
            masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.76); // desvanecimiento dulce

            oscFundamental.start(now);
            oscHarmonic1.start(now);
            oscHarmonic2.start(now);
            vibrato.start(now);

            oscFundamental.stop(now + 0.77);
            oscHarmonic1.stop(now + 0.77);
            oscHarmonic2.stop(now + 0.77);
            vibrato.stop(now + 0.77);
        } catch (e) {
            console.error("Web Audio Meow error:", e);
        }
    }

    static playSynthesizedPurr(duration = 3.0) {
        try {
            const ctx = this.getContext();
            const now = ctx.currentTime;

            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const mainGain = ctx.createGain();
            const outputGain = ctx.createGain();

            osc.type = 'sawtooth';
            osc.frequency.value = 85;

            filter.type = 'lowpass';
            filter.frequency.value = 250;

            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.type = 'sine';
            lfo.frequency.value = 3.8;
            lfoGain.gain.value = 0.22;

            mainGain.gain.value = 0.35;

            lfo.connect(lfoGain);
            lfoGain.connect(mainGain.gain);

            outputGain.gain.setValueAtTime(0, now);
            outputGain.gain.linearRampToValueAtTime(1.0, now + 0.2);
            outputGain.gain.setValueAtTime(1.0, now + duration - 0.25);
            outputGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            osc.connect(filter);
            filter.connect(mainGain);
            mainGain.connect(outputGain);
            outputGain.connect(ctx.destination);

            lfo.start(now);
            osc.start(now);

            lfo.stop(now + duration);
            osc.stop(now + duration);
        } catch (e) {
            console.error("Web Audio Purr error:", e);
        }
    }
}

// --- CAT REACTIONS SYSTEM (inspirado en lillys-box) ---
const CAT_REACTIONS = {
    greeting: [
        '¡Hola Citlali! ❤️',
        '¡Ya llegaste! 🎉',
        'Te esperaba 🐾',
        '¡Miau! Buenos días 🌞',
    ],
    fed: [
        '¡Ñam ñam! 😋',
        '¡Qué rico! 🍖',
        'Gracias por la comidita 🥰',
        'Delicioso! ⭐',
    ],
    played: [
        '¡Qué divertido! 🎮',
        '¡Otra vez! 🎉',
        'Jugar contigo es lo mejor ✨',
        'Wheee! 🌟',
    ],
    bathed: [
        '¡Qué limpio! 🛁',
        'Brillito brillito ✨',
        'Fresco y limpio 🧼',
        'Splish splash! 💧',
    ],
    sleepy: [
        'Buenas noches... 💤',
        'Zzz... 🌙',
        'A dormir... 😴',
        'Sweet dreams... 🌟',
    ],
    happy: [
        '¡Estoy muy feliz! 🥰',
        'Amo estar contigo 💖',
        'Eres la mejor persona ✨',
        'Contigo todo es bonito 🌈',
    ],
    sad: [
        'Un abracito... 🤗',
        '¿Jugamos? 🥺',
        'Necesito atención 💕',
        'Háblame... 🐾',
    ],
    hungry: [
        'Tengo hambre... 🍽️',
        '¿Algo de comer? 🥺',
        'Miau... comida 🙏',
        'Mi pancita suena 🥹',
    ],
    petted: [
        '❤️❤️❤️',
        '¡Más caricias! 💕',
        '*ronroneo* 🥰',
        'Amo tus mimos ✨',
    ],
    dirty: [
        '¡Estoy sucio! 🧼',
        'Un bañito... 🛁',
        'Me siento mugroso 🥺',
    ],
};

function getCatReaction(eventType) {
    const pool = CAT_REACTIONS[eventType] || CAT_REACTIONS.greeting;
    return pool[Math.floor(Math.random() * pool.length)];
}

// --- CAT NEEDS SYSTEM (inspirado en lillys-box) ---
function initCatNeeds() {
    if (!appState.settings.cat.needs) {
        appState.settings.cat.needs = {
            hunger: 80,
            happiness: 80,
            hygiene: 80,
            energy: 80,
            lastDecay: Date.now(),
        };
    }
    if (!appState.settings.cat.accessories) {
        appState.settings.cat.accessories = {
            hat: false,
            bow: false,
            glasses: false,
        };
    }
    // Ensure all need keys exist
    const needs = appState.settings.cat.needs;
    if (needs.hunger === undefined) needs.hunger = 80;
    if (needs.happiness === undefined) needs.happiness = 80;
    if (needs.hygiene === undefined) needs.hygiene = 80;
    if (needs.energy === undefined) needs.energy = 80;
    if (!needs.lastDecay) needs.lastDecay = Date.now();
}

let catDecayTimer = null;

function startCatDecayTimer() {
    if (catDecayTimer) clearInterval(catDecayTimer);
    catDecayTimer = setInterval(() => {
        if (!appState.settings.cat || !appState.settings.cat.enabled) return;
        const needs = appState.settings.cat.needs;
        if (!needs) return;
        const now = Date.now();
        const elapsed = (now - (needs.lastDecay || now)) / 1000;
        if (elapsed < 300) return; // decay every 5 minutes

        const ticks = Math.floor(elapsed / 300);
        needs.hunger = Math.max(0, needs.hunger - ticks * 3);
        needs.happiness = Math.max(0, needs.happiness - ticks * 2);
        needs.hygiene = Math.max(0, needs.hygiene - ticks * 2);
        needs.energy = Math.max(0, needs.energy - ticks * 2);
        needs.lastDecay = now;

        // Auto-reactions when needs are low
        const localBubble = document.getElementById('local-cat-bubble');
        if (localBubble && !localBubble.classList.contains('visible')) {
            if (needs.hunger < 25 && Math.random() < 0.4) {
                showCatReaction('hungry');
            } else if (needs.happiness < 25 && Math.random() < 0.4) {
                showCatReaction('sad');
            } else if (needs.hygiene < 25 && Math.random() < 0.4) {
                showCatReaction('dirty');
            }
        }

        updateNeedsIndicators();
        saveState();
    }, 30000);
}

function updateNeedsIndicators() {
    const panel = document.getElementById('cat-needs-panel');
    if (!panel) return;
    const needs = appState.settings.cat.needs;
    if (!needs) return;
    panel.innerHTML = `
        <div class="need-item" title="Alimento">
            <span class="need-icon">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>
            </span>
            <div class="need-bar"><div class="need-fill" style="width:${needs.hunger}%;background:var(--gold-primary)"></div></div>
        </div>
        <div class="need-item" title="Cariño">
            <span class="need-icon">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </span>
            <div class="need-bar"><div class="need-fill" style="width:${needs.happiness}%;background:var(--crimson-period)"></div></div>
        </div>
        <div class="need-item" title="Higiene">
            <span class="need-icon">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
            </span>
            <div class="need-bar"><div class="need-fill" style="width:${needs.hygiene}%;background:#8FA89B"></div></div>
        </div>
        <div class="need-item" title="Energía">
            <span class="need-icon">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </span>
            <div class="need-bar"><div class="need-fill" style="width:${needs.energy}%;background:#B88B58"></div></div>
        </div>
    `;
}

function feedCat() {
    const needs = appState.settings.cat.needs;
    needs.hunger = Math.min(100, needs.hunger + 30);
    needs.lastDecay = Date.now();
    showCatReaction('fed');
    updateNeedsIndicators();
    saveState();
    CatAudio.playPurr(2);
}

function playWithCat() {
    const needs = appState.settings.cat.needs;
    needs.happiness = Math.min(100, needs.happiness + 25);
    needs.energy = Math.max(0, needs.energy - 10);
    needs.lastDecay = Date.now();
    showCatReaction('played');
    if (catApi.setAnimation) {
        catApi.setAnimation('happy');
        setTimeout(() => catApi.setAnimation('idle'), 2000);
    }
    updateNeedsIndicators();
    saveState();
}

function batheCat() {
    const needs = appState.settings.cat.needs;
    needs.hygiene = Math.min(100, needs.hygiene + 35);
    needs.happiness = Math.max(0, needs.happiness - 5);
    needs.lastDecay = Date.now();
    showCatReaction('bathed');
    updateNeedsIndicators();
    saveState();
}

function putCatToSleep() {
    const needs = appState.settings.cat.needs;
    needs.energy = Math.min(100, needs.energy + 40);
    needs.happiness = Math.max(0, needs.happiness + 5);
    needs.lastDecay = Date.now();
    showCatReaction('sleepy');
    if (catApi.setAnimation) {
        catApi.setAnimation('sleep');
        setTimeout(() => catApi.setAnimation('idle'), 5000);
    }
    updateNeedsIndicators();
    saveState();
}

function showCatReaction(eventType) {
    const localBubble = document.getElementById('local-cat-bubble');
    const localWrapper = document.getElementById('local-cat-wrapper');
    if (!localBubble || !localWrapper) return;
    const text = getCatReaction(eventType);
    if (localCatState.bubbleTimeout) clearTimeout(localCatState.bubbleTimeout);
    clearTimeout(localCatState.walkTimeout);
    localCatState.isWalking = false;

    if (!localWrapper.classList.contains('state-sleep') && catApi.setAnimation) {
        catApi.setAnimation('happy');
    }
    localBubble.textContent = text;
    localBubble.classList.add('visible');

    // Sync action with native overlay cat
    if (window.AndroidApp && window.AndroidApp.triggerOverlayAction) {
        window.AndroidApp.triggerOverlayAction(eventType);
    }

    localCatState.bubbleTimeout = setTimeout(() => {
        localBubble.classList.remove('visible');
        if (!localWrapper.classList.contains('state-sleep') && catApi.setAnimation) {
            catApi.setAnimation('idle');
        }
    }, 3500);
}

// Module-level reference for cat animation control
let catApi = { setAnimation: null, showBubble: null };

let localCatState = {
    x: 20,
    y: 80,
    isWalking: false,
    walkTimeout: null,
    bubbleTimeout: null,
    zzzInterval: null
};

function syncQuotesToAndroid() {
    if (window.AndroidApp && window.AndroidApp.saveQuotes) {
        const quotesSource = (appState.quotes && appState.quotes.length > 0) ? appState.quotes : BEAUTIFUL_QUOTES;
        window.AndroidApp.saveQuotes(JSON.stringify(quotesSource));
    }
}

function initVirtualCat() {
    const localContainer = document.getElementById('local-cat-container');
    const localWrapper = document.getElementById('local-cat-wrapper');
    const localBubble = document.getElementById('local-cat-bubble');

    if (!localContainer || !localWrapper || !localBubble) return;

    // Ensure settings object is initialized
    if (!appState.settings.cat) {
        appState.settings.cat = {
            enabled: true,
            overlayEnabled: false,
            skin: 'patched',
            size: 'medium',
            hideInGames: false
        };
    } else if (appState.settings.cat.hideInGames === undefined) {
        appState.settings.cat.hideInGames = false;
    }

    // Initialize cat needs & accessories
    initCatNeeds();
    startCatDecayTimer();

    // Create needs panel if not existing
    if (!document.getElementById('cat-needs-panel')) {
        const panel = document.createElement('div');
        panel.id = 'cat-needs-panel';
        panel.className = 'cat-needs-panel';
        localContainer.parentNode.insertBefore(panel, localContainer);
        updateNeedsIndicators();
    }

    // Wire cat action buttons
    const btnFeed = document.getElementById('btn-cat-feed');
    const btnPlay = document.getElementById('btn-cat-play');
    const btnBathe = document.getElementById('btn-cat-bathe');
    const btnSleep = document.getElementById('btn-cat-sleep');
    if (btnFeed) btnFeed.addEventListener('click', feedCat);
    if (btnPlay) btnPlay.addEventListener('click', playWithCat);
    if (btnBathe) btnBathe.addEventListener('click', batheCat);
    if (btnSleep) btnSleep.addEventListener('click', putCatToSleep);

    // Wire accessory selectors
    const selAccHat = document.getElementById('select-cat-hat');
    const selAccBow = document.getElementById('select-cat-bow');
    const selAccGlasses = document.getElementById('select-cat-glasses');
    if (selAccHat) {
        selAccHat.value = appState.settings.cat.accessories?.hat ? 'yes' : 'no';
        selAccHat.addEventListener('change', () => {
            appState.settings.cat.accessories.hat = selAccHat.value === 'yes';
            applyCatAccessories();
            saveState();
            syncOverlayCatNative();
        });
    }
    if (selAccBow) {
        selAccBow.value = appState.settings.cat.accessories?.bow ? 'yes' : 'no';
        selAccBow.addEventListener('change', () => {
            appState.settings.cat.accessories.bow = selAccBow.value === 'yes';
            applyCatAccessories();
            saveState();
            syncOverlayCatNative();
        });
    }
    if (selAccGlasses) {
        selAccGlasses.value = appState.settings.cat.accessories?.glasses ? 'yes' : 'no';
        selAccGlasses.addEventListener('change', () => {
            appState.settings.cat.accessories.glasses = selAccGlasses.value === 'yes';
            applyCatAccessories();
            saveState();
            syncOverlayCatNative();
        });
    }

    function applyCatAccessories() {
        const acc = appState.settings.cat.accessories || {};
        localContainer.classList.toggle('has-hat', acc.hat);
        localContainer.classList.toggle('has-bow', acc.bow);
        localContainer.classList.toggle('has-glasses', acc.glasses);
    }
    applyCatAccessories();

    // Apply settings to UI inputs
    const swLocal = document.getElementById('switch-cat-local');
    const swOverlay = document.getElementById('switch-cat-overlay');
    const swHideGames = document.getElementById('switch-cat-hide-games');
    const selSkin = document.getElementById('select-cat-skin');
    const selSize = document.getElementById('select-cat-size');

    if (swLocal) swLocal.checked = appState.settings.cat.enabled;
    if (swOverlay) swOverlay.checked = appState.settings.cat.overlayEnabled;
    if (swHideGames) swHideGames.checked = appState.settings.cat.hideInGames;
    if (selSkin) selSkin.value = appState.settings.cat.skin;
    if (selSize) selSize.value = appState.settings.cat.size;

    // Update Cat presentation
    function applyCatVisualSettings() {
        const catSettings = appState.settings.cat;
        const needsPanel = document.getElementById('cat-needs-panel');

        // Local Cat visibility
        if (catSettings.enabled) {
            localContainer.classList.remove('hidden');
            if (needsPanel) needsPanel.classList.remove('hidden');
        } else {
            localContainer.classList.add('hidden');
            if (needsPanel) needsPanel.classList.add('hidden');
        }

        // Apply skin & size classes to container
        localContainer.className = `local-cat-container skin-${catSettings.skin} size-${catSettings.size}`;
        if (!catSettings.enabled) {
            localContainer.classList.add('hidden');
        }
    }

    applyCatVisualSettings();
    applyCatAccessories();
    syncOverlayCatNative();

    // Trigger local movement loop if enabled
    let movementInterval = null;

    function startLocalMovement() {
        clearInterval(movementInterval);
        movementInterval = setInterval(() => {
            if (!appState.settings.cat.enabled || localCatState.isWalking || (localBubble && localBubble.classList.contains('visible'))) return;

            // Random action distribution:
            // walk: 40% (0-39), idle: 25% (40-64), sleep: 15% (65-79), stretch: 7% (80-86), lick: 7% (87-93), scratch: 6% (94-99)
            const roll = Math.floor(Math.random() * 100);
            let nextState = 'idle';

            if (roll < 40) {
                nextState = 'walk';
            } else if (roll < 65) {
                nextState = 'idle';
            } else if (roll < 80) {
                nextState = 'sleep';
            } else if (roll < 87) {
                nextState = 'stretch';
            } else if (roll < 94) {
                nextState = 'lick';
            } else {
                nextState = 'scratch';
            }

            // Random meow chance (15%) when transitioning to active states (not sleep)
            if (nextState !== 'sleep' && Math.random() < 0.15) {
                if (!localBubble.classList.contains('visible')) {
                    CatAudio.playMeow();
                    showLocalCatBubble(Math.random() < 0.5 ? "¡Miau!" : "¡Hola Citlali!", 2000);
                }
            }

            if (nextState === 'walk') {
                walkLocalCat();
            } else {
                setLocalCatAnimation(nextState);
            }
        }, 7000);
    }

    function setLocalCatAnimation(state, direction) {
        localWrapper.className = `state-${state}`;
        if (direction === -1) {
            localWrapper.style.transform = 'scaleX(-1)';
        } else if (direction === 1) {
            localWrapper.style.transform = 'scaleX(1)';
        }

        // Handle Zzz particles
        clearInterval(localCatState.zzzInterval);
        if (state === 'sleep') {
            localCatState.zzzInterval = setInterval(() => {
                const zzz = document.createElement('div');
                zzz.className = 'local-zzz';
                zzz.textContent = 'z';
                zzz.style.left = '64px';
                zzz.style.top = '15px';
                localContainer.appendChild(zzz);
                setTimeout(() => zzz.remove(), 2500);
            }, 1500);
        }
    }
    catApi.setAnimation = setLocalCatAnimation;

    function walkLocalCat() {
        if (localCatState.isWalking) return;
        localCatState.isWalking = true;

        const appContainer = document.querySelector('.app-container');
        if (!appContainer) return;

        const appWidth = appContainer.clientWidth;
        const appHeight = appContainer.clientHeight;

        let catSize = 80;
        if (appState.settings.cat.size === 'small') catSize = 60;
        if (appState.settings.cat.size === 'large') catSize = 100;

        // X bounds: 0 to width - size
        const targetX = Math.floor(Math.random() * (appWidth - catSize));
        // Y bounds: 65 (above menu) to height - size - 90 (below header)
        const targetY = 65 + Math.floor(Math.random() * (appHeight - catSize - 155));

        const startX = localCatState.x;
        const startY = localCatState.y;

        const distance = Math.hypot(targetX - startX, targetY - startY);
        const speed = 40; // pixels per second
        const duration = Math.max(1.5, distance / speed);

        const direction = (targetX > startX) ? 1 : -1;
        setLocalCatAnimation('walk', direction);

        // Apply smooth transition
        localContainer.style.transition = `left ${duration}s linear, bottom ${duration}s linear`;
        localContainer.style.left = `${targetX}px`;
        localContainer.style.bottom = `${targetY}px`;

        localCatState.x = targetX;
        localCatState.y = targetY;

        clearTimeout(localCatState.walkTimeout);
        localCatState.walkTimeout = setTimeout(() => {
            localCatState.isWalking = false;
            setLocalCatAnimation('idle');
        }, duration * 1000);
    }

    function showLocalCatBubble(text, duration = 4000) {
        const appContainer = document.querySelector('.app-container');
        const appWidth = appContainer ? appContainer.clientWidth : 360;

        let catSize = 80;
        if (appState.settings.cat.size === 'small') catSize = 60;
        if (appState.settings.cat.size === 'large') catSize = 100;

        const centerX = localCatState.x + catSize / 2;
        let bubbleLeft = centerX - 85;
        bubbleLeft = Math.max(5, Math.min(appWidth - 175, bubbleLeft));

        localBubble.style.left = `${bubbleLeft - localCatState.x}px`;
        localBubble.style.marginLeft = '0px';
        localBubble.style.setProperty('--arrow-left', `${centerX - bubbleLeft}px`);

        localBubble.textContent = text;
        localBubble.classList.add('visible');

        clearTimeout(localCatState.bubbleTimeout);
        localCatState.bubbleTimeout = setTimeout(() => {
            localBubble.classList.remove('visible');
            setLocalCatAnimation('idle');
        }, duration);
    }
    catApi.showBubble = showLocalCatBubble;

    let isLocalDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let containerStartX = 0;
    let containerStartY = 0;
    let dragHasMoved = false;

    localWrapper.addEventListener('pointerdown', (e) => {
        // Cancel ongoing movement/walk
        clearTimeout(localCatState.walkTimeout);
        localCatState.isWalking = false;

        // Wake up if sleeping
        if (localWrapper.classList.contains('state-sleep')) {
            setLocalCatAnimation('idle');
        }

        // Disable transitions during dragging
        localContainer.style.transition = 'none';

        isLocalDragging = true;
        dragHasMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        containerStartX = localCatState.x;
        containerStartY = localCatState.y;

        localWrapper.setPointerCapture(e.pointerId);
        e.stopPropagation();
    });

    localWrapper.addEventListener('pointermove', (e) => {
        if (!isLocalDragging) return;

        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;

        if (Math.hypot(dx, dy) > 8) {
            dragHasMoved = true;
        }

        let targetX = containerStartX + dx;
        // bottom increases upwards, clientY increases downwards
        let targetY = containerStartY - dy;

        const appContainer = document.querySelector('.app-container');
        if (!appContainer) return;
        const appWidth = appContainer.clientWidth;
        const appHeight = appContainer.clientHeight;

        let catSize = 80;
        if (appState.settings.cat.size === 'small') catSize = 60;
        if (appState.settings.cat.size === 'large') catSize = 100;

        // Bound within container
        targetX = Math.max(0, Math.min(appWidth - catSize, targetX));
        targetY = Math.max(65, Math.min(appHeight - catSize - 155, targetY));

        localContainer.style.left = `${targetX}px`;
        localContainer.style.bottom = `${targetY}px`;

        localCatState.x = targetX;
        localCatState.y = targetY;

        e.stopPropagation();
    });

    localWrapper.addEventListener('pointerup', (e) => {
        if (!isLocalDragging) return;
        isLocalDragging = false;

        localWrapper.releasePointerCapture(e.pointerId);
        e.stopPropagation();
    });

    // Tap/Click local cat interaction
    localWrapper.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dragHasMoved) {
            // Dragged, don't show bubble or play purr
            return;
        }

        // Play purr sound
        CatAudio.playPurr(4.0);

        // Spawn hearts
        for (let i = 0; i < 4; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'local-heart';
                heart.textContent = ['❤️', '💖', '💕', '💗'][Math.floor(Math.random() * 4)];
                heart.style.left = `${35 + Math.random() * 20}px`;
                heart.style.top = '25px';
                heart.style.setProperty('--dx', `${-15 + Math.random() * 30}px`);
                localContainer.appendChild(heart);
                setTimeout(() => heart.remove(), 1000);
            }, i * 150);
        }

        // Show happy animation
        setLocalCatAnimation('happy');

        // Show quote
        const quotesSource = (appState.quotes && appState.quotes.length > 0) ? appState.quotes : BEAUTIFUL_QUOTES;
        const randomQuote = quotesSource[Math.floor(Math.random() * quotesSource.length)];

        showLocalCatBubble(randomQuote, 4000);
    });

    if (appState.settings.cat.enabled) {
        startLocalMovement();
    }

    // Settings listeners
    if (swLocal) {
        swLocal.addEventListener('change', () => {
            appState.settings.cat.enabled = swLocal.checked;
            saveState();
            applyCatVisualSettings();
            applyCatAccessories();
            if (swLocal.checked) {
                startLocalMovement();
            } else {
                clearInterval(movementInterval);
                clearTimeout(localCatState.walkTimeout);
                localCatState.isWalking = false;
                setLocalCatAnimation('idle');
            }
        });
    }

    if (swOverlay) {
        swOverlay.addEventListener('change', () => {
            const requested = swOverlay.checked;
            if (requested) {
                // Check permissions first!
                if (window.AndroidApp && window.AndroidApp.checkOverlayPermission) {
                    const hasPermission = window.AndroidApp.checkOverlayPermission();
                    if (!hasPermission) {
                        alert("Para mostrar al gatito fuera de la app, necesitas conceder el permiso de superposición (Dibujar sobre otras apps) en la siguiente pantalla.");
                        window.AndroidApp.requestOverlayPermission();
                        // Uncheck toggle until permission is granted
                        swOverlay.checked = false;
                        return;
                    }
                } else {
                    alert("La superposición fuera de la pantalla de la app solo está soportada en dispositivos Android.");
                    swOverlay.checked = false;
                    return;
                }
            }

            appState.settings.cat.overlayEnabled = requested;
            saveState();
            syncOverlayCatNative();
        });
    }

    if (swHideGames) {
        swHideGames.addEventListener('change', () => {
            const requested = swHideGames.checked;
            if (requested) {
                if (window.AndroidApp && window.AndroidApp.checkUsageStatsPermission) {
                    const hasPermission = window.AndroidApp.checkUsageStatsPermission();
                    if (!hasPermission) {
                        alert("Para ocultar al gatito en los juegos, necesitas conceder el permiso de acceso de uso en la siguiente pantalla.");
                        window.AndroidApp.requestUsageStatsPermission();
                    }
                } else {
                    alert("Esta opción solo está disponible en dispositivos Android.");
                    swHideGames.checked = false;
                    return;
                }
            }

            appState.settings.cat.hideInGames = requested;
            saveState();

            // Sync immediately to Android preferences
            if (window.AndroidApp && window.AndroidApp.saveSetting) {
                window.AndroidApp.saveSetting("hideInGames", requested);
            }
            syncOverlayCatNative();
        });
    }

    if (selSkin) {
        selSkin.addEventListener('change', () => {
            appState.settings.cat.skin = selSkin.value;
            saveState();
            applyCatVisualSettings();
            applyCatAccessories();
            syncOverlayCatNative();
        });
    }

    if (selSize) {
        selSize.addEventListener('change', () => {
            appState.settings.cat.size = selSize.value;
            saveState();
            applyCatVisualSettings();
            applyCatAccessories();
            syncOverlayCatNative();
        });
    }

    // Sync state changes with native service
    function syncOverlayCatNative() {
        if (window.AndroidApp && window.AndroidApp.toggleOverlayCat) {
            const catSettings = appState.settings.cat;
            // First save latest quotes to Android shared prefs
            syncQuotesToAndroid();

            if (window.AndroidApp.saveSetting) {
                window.AndroidApp.saveSetting("hideInGames", catSettings.hideInGames || false);
            }

            const acc = catSettings.accessories || {};
            window.AndroidApp.toggleOverlayCat(
                catSettings.overlayEnabled,
                catSettings.skin,
                catSettings.size,
                acc.hat || false,
                acc.bow || false,
                acc.glasses || false
            );
        }
    }
}


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initQuotesAndSplash();
    loadSettingsUI();
    setupNavigation();
    updateDashboard();
    checkForUpdates();
    setupMirror();
    initVirtualCat();

    // Iniciar sincronización de segundo plano con Google Sheets
    fetchFromGoogleSheet();

    // Unregister any active Service Worker inside the APK to prevent caching bugs
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(registrations => {
            for (let registration of registrations) {
                registration.unregister();
            }
        });
    }

    // Clear caches to force loading fresh asset files
    if ('caches' in window) {
        caches.keys().then(names => {
            for (let name of names) {
                caches.delete(name);
            }
        });
    }
});

// --- DEVICE OPTIMIZER SYSTEM ---
let scannedApps = [];
let lastScanTime = null;

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Update phone storage progress bar
function updateStorageUI() {
    let totalBytes = 128 * 1024 * 1024 * 1024; // 128 GB default
    let usedBytes = 52.4 * 1024 * 1024 * 1024;  // 52.4 GB default

    if (window.AndroidApp && window.AndroidApp.getStorageInfo) {
        try {
            const info = JSON.parse(window.AndroidApp.getStorageInfo());
            if (info.success) {
                totalBytes = info.totalBytes;
                usedBytes = info.usedBytes;
            }
        } catch (e) {
            console.error("Error reading storage info:", e);
        }
    }

    // Format to GB
    const totalGB = (totalBytes / (1024 * 1024 * 1024)).toFixed(1);
    const usedGB = (usedBytes / (1024 * 1024 * 1024)).toFixed(1);
    const percent = ((usedBytes / totalBytes) * 100).toFixed(0);

    const txtVal = document.getElementById('storage-text-value');
    const fill = document.getElementById('storage-progress-fill');

    if (txtVal) txtVal.textContent = `${usedGB} GB / ${totalGB} GB (${percent}%)`;
    if (fill) fill.style.width = `${percent}%`;
}

function initOptimizeView() {
    // Event listeners registration (guarded to avoid duplicates)
    if (!window.optimizeEventsRegistered) {
        if (els.btnRequestOptimizePermission) {
            els.btnRequestOptimizePermission.addEventListener('click', () => {
                if (window.AndroidApp && window.AndroidApp.requestUsageStatsPermission) {
                    window.AndroidApp.requestUsageStatsPermission();
                } else {
                    alert("Esta opción solo está disponible en dispositivos Android.");
                }
            });
        }

        if (els.btnRescanOptimize) {
            els.btnRescanOptimize.addEventListener('click', () => {
                startOptimizeScan();
            });
        }

        if (els.btnForceStop) {
            els.btnForceStop.addEventListener('click', () => {
                optimizeDevice('force_stop');
            });
        }

        if (els.btnClearCache) {
            els.btnClearCache.addEventListener('click', () => {
                optimizeDevice('clear_cache');
            });
        }

        const btnToggleAll = document.getElementById('btn-toggle-all-apps');
        if (btnToggleAll) {
            btnToggleAll.addEventListener('click', () => {
                const checkboxes = document.querySelectorAll('.optimize-app-checkbox');
                const anyChecked = Array.from(checkboxes).some(cb => cb.checked);

                checkboxes.forEach(cb => {
                    cb.checked = !anyChecked;
                });

                btnToggleAll.textContent = anyChecked ? "Seleccionar Todo" : "Deseleccionar Todo";
            });
        }

        window.optimizeEventsRegistered = true;
    }

    // Check permissions
    let hasPermission = false;
    const isAndroid = !!(window.AndroidApp);

    if (isAndroid && window.AndroidApp.checkUsageStatsPermission) {
        hasPermission = window.AndroidApp.checkUsageStatsPermission();
    } else {
        // Safe fallback for web testing/desktop browser: simulate having permission
        hasPermission = true;
    }

    if (!hasPermission) {
        els.optimizePermissionCard.classList.remove('hidden');
        els.optimizeResultsCard.classList.add('hidden');
        if (els.btnForceStop) els.btnForceStop.disabled = true;
        if (els.btnClearCache) els.btnClearCache.disabled = true;

        // Update dashboard score to warn permission is missing
        els.optimizeScore.textContent = "--";
        els.optimizeStatus.textContent = "Permiso Requerido";
        els.optimizeRingFill.style.strokeDashoffset = "534";
    } else {
        els.optimizePermissionCard.classList.add('hidden');
        els.optimizeResultsCard.classList.remove('hidden');

        // Update Storage UI
        updateStorageUI();

        // Auto-scan if never done or last scan was long ago
        if (scannedApps.length === 0) {
            startOptimizeScan();
        } else {
            renderScanResults();
        }
    }
}

// Global callback for native permission change event
window.onPermissionChanged = function (hasPermission) {
    initOptimizeView();
};

function resetForceStopButton() {
    if (!els.btnForceStop) return;
    els.btnForceStop.disabled = false;
    els.btnForceStop.innerHTML = `
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="5" y="5" width="14" height="14" rx="3"></rect>
        </svg>
        <span id="btn-force-stop-text">Forzar Detención</span>`;
}

function resetClearCacheButton() {
    if (!els.btnClearCache) return;
    els.btnClearCache.disabled = false;
    els.btnClearCache.innerHTML = `
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
        <span id="btn-clear-cache-text">Borrar Caché</span>`;
}

function resetRescanButton() {
    if (!els.btnRescanOptimize) return;
    els.btnRescanOptimize.disabled = false;
    els.btnRescanOptimize.innerHTML = `
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="23 4 23 10 17 10"></polyline>
            <polyline points="1 20 1 14 7 14"></polyline>
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
        <span id="btn-rescan-optimize-text">Buscar Caché y Apps</span>`;
}

function startOptimizeScan() {
    els.optimizeScanLoading.classList.remove('hidden');
    els.optimizeResultsCard.classList.add('hidden');
    if (els.btnForceStop) els.btnForceStop.disabled = true;
    if (els.btnClearCache) els.btnClearCache.disabled = true;

    // Add spinner to rescan button
    if (els.btnRescanOptimize) {
        els.btnRescanOptimize.disabled = true;
        els.btnRescanOptimize.innerHTML = `<span class="btn-spinner"></span> Buscando...`;
    }

    // Animate score status
    els.optimizeScore.textContent = "--";
    els.optimizeStatus.textContent = "Escaneando...";
    els.optimizeRingFill.style.strokeDashoffset = "534";
    els.optimizeRingFill.classList.add('optimize-active');

    if (window.AndroidApp && window.AndroidApp.startAppScan) {
        window.AndroidApp.startAppScan();
    } else {
        // Simulated scan for browser debug
        setTimeout(() => {
            const mockApps = [
                { name: "WhatsApp", packageName: "com.whatsapp", cacheSize: 425987120, isSystem: false, icon: "" },
                { name: "Chrome", packageName: "com.android.chrome", cacheSize: 289123400, isSystem: true, icon: "" },
                { name: "Instagram", packageName: "com.instagram.android", cacheSize: 521876500, isSystem: false, icon: "" },
                { name: "YouTube", packageName: "com.google.android.youtube", cacheSize: 312000000, isSystem: true, icon: "" },
                { name: "Luna (Ciserli)", packageName: "com.example.luna", cacheSize: 1543000, isSystem: false, icon: "" }
            ];
            window.onScanComplete(JSON.stringify(mockApps));
        }, 1500);
    }
}

// Global callback triggered by Android java interface
window.onScanComplete = function (appsJson) {
    try {
        scannedApps = JSON.parse(appsJson);
        lastScanTime = new Date();
        renderScanResults();
    } catch (e) {
        console.error("Error parsing scan results:", e);
        window.onScanError("Error de formato de datos.");
    } finally {
        resetRescanButton();
    }
};

window.onScanError = function (errorMsg) {
    els.optimizeScanLoading.classList.add('hidden');
    els.optimizeResultsCard.classList.remove('hidden');
    els.optimizeRingFill.classList.remove('optimize-active');

    resetRescanButton();

    alert("Error de escaneo: " + errorMsg);
};

function renderScanResults() {
    els.optimizeScanLoading.classList.add('hidden');
    els.optimizeResultsCard.classList.remove('hidden');
    els.optimizeRingFill.classList.remove('optimize-active');

    // Update Storage UI too
    updateStorageUI();

    // Sort applications: user apps with cache first, then by size descending
    scannedApps.sort((a, b) => b.cacheSize - a.cacheSize);

    // Calculate total cache size
    let totalCacheBytes = 0;
    scannedApps.forEach(app => {
        totalCacheBytes += app.cacheSize;
    });

    els.optimizeTotalCache.textContent = formatBytes(totalCacheBytes);
    els.optimizeTotalApps.textContent = scannedApps.length;

    if (lastScanTime) {
        const timeStr = lastScanTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        els.optimizeLastTime.textContent = timeStr;
    } else {
        els.optimizeLastTime.textContent = "Ahora";
    }

    // Reset toggle-all text to Deseleccionar Todo
    const btnToggleAll = document.getElementById('btn-toggle-all-apps');
    if (btnToggleAll) {
        btnToggleAll.textContent = "Deseleccionar Todo";
    }

    // Determine Score & Health status based on cache size
    let score = 100;
    let statusText = "Excelente";
    let scoreColor = "var(--gold-primary)";

    if (totalCacheBytes > 1024 * 1024 * 1024) { // > 1 GB
        score = 50;
        statusText = "Crítico";
        scoreColor = "var(--crimson-period)";
    } else if (totalCacheBytes > 500 * 1024 * 1024) { // > 500 MB
        score = 75;
        statusText = "Regular";
    } else if (totalCacheBytes > 100 * 1024 * 1024) { // > 100 MB
        score = 90;
        statusText = "Bueno";
    }

    els.optimizeScore.textContent = score;
    els.optimizeStatus.textContent = statusText;
    els.optimizeScore.style.color = scoreColor;

    // Draw ring progress
    const progressPercent = score / 100;
    const dashoffset = Math.max(0, Math.min(534, 534 - (534 * progressPercent)));
    els.optimizeRingFill.style.strokeDashoffset = dashoffset;

    // Enable optimizing button if we have apps or cache
    resetForceStopButton();
    resetClearCacheButton();

    // Build list
    els.optimizeAppsList.innerHTML = "";
    if (scannedApps.length === 0) {
        els.optimizeAppsList.innerHTML = '<div class="empty-state">No se detectó caché en ninguna aplicación. ¡Tu cel está limpio!</div>';
        return;
    }

    scannedApps.forEach(app => {
        const row = document.createElement('div');
        row.className = "optimize-app-item";

        // Icon base64
        const iconSrc = app.icon ? `data:image/png;base64,${app.icon}` : 'icon.svg';
        const formattedCache = formatBytes(app.cacheSize);

        row.innerHTML = `
            <div class="optimize-app-info">
                <img class="optimize-app-icon" src="${iconSrc}" onerror="this.src='icon.svg'">
                <div class="optimize-app-meta">
                    <span class="optimize-app-name">${app.name}</span>
                    <span class="optimize-app-pkg">${app.packageName}</span>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <span class="optimize-app-size">${formattedCache}</span>
                <input type="checkbox" class="optimize-app-checkbox" data-package="${app.packageName}" checked>
            </div>
        `;

        // Clicking on the item opens settings to clear cache manually
        row.addEventListener('click', (e) => {
            // Prevent trigger if clicking the checkbox
            if (e.target.classList.contains('optimize-app-checkbox')) {
                // Update toggle-all button text dynamically based on state
                setTimeout(() => {
                    const checkboxes = document.querySelectorAll('.optimize-app-checkbox');
                    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
                    const btnToggleAll = document.getElementById('btn-toggle-all-apps');
                    if (btnToggleAll) {
                        btnToggleAll.textContent = allChecked ? "Deseleccionar Todo" : "Seleccionar Todo";
                    }
                }, 10);
                return;
            }

            if (confirm(`¿Quieres abrir la configuración de ${app.name} para borrar su caché manualmente?`)) {
                if (window.AndroidApp && window.AndroidApp.openAppSettings) {
                    window.AndroidApp.openAppSettings(app.packageName);
                } else {
                    alert(`Redirección simulada a Ajustes de ${app.packageName}`);
                }
            }
        });

        els.optimizeAppsList.appendChild(row);
    });
}

function optimizeDevice(actionType) {
    // Get checked apps to close processes
    const checkboxes = document.querySelectorAll('.optimize-app-checkbox:checked');
    const selectedPackages = [];
    checkboxes.forEach(cb => {
        selectedPackages.push(cb.getAttribute('data-package'));
    });

    if (selectedPackages.length === 0) {
        alert("Por favor, selecciona al menos una aplicación para optimizar.");
        return;
    }

    const targetBtn = actionType === 'force_stop' ? els.btnForceStop : els.btnClearCache;
    const targetLabel = actionType === 'force_stop' ? 'Forzar Detención' : 'Borrar Caché';

    if (window.AndroidApp && window.AndroidApp.optimizeApps) {
        // If accessibility service is supported but not enabled, request it
        if (window.AndroidApp.isAccessibilityServiceEnabled && !window.AndroidApp.isAccessibilityServiceEnabled()) {
            const confirmSetting = confirm(`Para realizar la acción de ${targetLabel.toLowerCase()} automáticamente, Ciserli necesita el Permiso de Accesibilidad.\n\n¿Deseas ir a Ajustes ahora para activarlo?\n(Busca 'Servicio de Optimización de Ciserli')`);
            if (confirmSetting) {
                window.AndroidApp.requestAccessibilityService();
            } else {
                // Fallback to basic optimization
                if (confirm(`¿Deseas realizar una acción de ${targetLabel.toLowerCase()} básica (ligera) en su lugar?`)) {
                    runLightweightOptimization(selectedPackages, actionType);
                }
            }
            return;
        }

        if (els.btnForceStop) els.btnForceStop.disabled = true;
        if (els.btnClearCache) els.btnClearCache.disabled = true;
        targetBtn.innerHTML = `<span class="btn-spinner"></span> Iniciando...`;
        els.optimizeRingFill.classList.add('optimize-active');

        setTimeout(() => {
            try {
                const resultStr = window.AndroidApp.optimizeApps(JSON.stringify(selectedPackages), actionType);
                const result = JSON.parse(resultStr);

                if (result.success) {
                    if (result.async) {
                        // The cleaning process is running asynchronously via accessibility service
                        return;
                    }

                    const ramFormatted = formatBytes(result.ramFreed);
                    const ownCacheFormatted = formatBytes(result.ownCacheFreed);
                    const systemCleanedFormatted = formatBytes(result.systemCleaned);

                    let msg = "";
                    if (actionType === 'force_stop') {
                        msg = `Forzar Detención Completado\n\n- Memoria RAM liberada (estimada): ${ramFormatted}`;
                    } else {
                        msg = `Limpieza de Caché Completada\n\n- Caché de Ciserli eliminada: ${ownCacheFormatted}\n- Petición de limpieza de almacenamiento procesada con éxito.`;
                    }
                    alert(msg);

                    // Rescan to update the sizes
                    startScanAfterOptimization();
                } else {
                    alert("Error al optimizar: " + (result.error || "Desconocido"));
                    resetForceStopButton();
                    resetClearCacheButton();
                    els.optimizeRingFill.classList.remove('optimize-active');
                }
            } catch (err) {
                alert("Error durante la optimización: " + err.message);
                resetForceStopButton();
                resetClearCacheButton();
                els.optimizeRingFill.classList.remove('optimize-active');
            }
        }, 1200);
    } else {
        if (els.btnForceStop) els.btnForceStop.disabled = true;
        if (els.btnClearCache) els.btnClearCache.disabled = true;
        targetBtn.innerHTML = `<span class="btn-spinner"></span> Optimizando...`;
        els.optimizeRingFill.classList.add('optimize-active');

        // simulated optimization for desktop browser testing
        setTimeout(() => {
            alert(`Optimización Completada\n\nAcción ejecutada: ${targetLabel}\n- Memoria RAM liberada: 250 MB\n- Caché de apps liberada: 520 MB`);

            // Clear simulated cache sizes
            if (actionType === 'clear_cache') {
                scannedApps.forEach(app => {
                    if (selectedPackages.includes(app.packageName)) {
                        app.cacheSize = 0;
                    }
                });
            }

            renderScanResults();
        }, 2000);
    }
}

function runLightweightOptimization(selectedPackages, actionType) {
    if (els.btnForceStop) els.btnForceStop.disabled = true;
    if (els.btnClearCache) els.btnClearCache.disabled = true;
    const targetBtn = actionType === 'force_stop' ? els.btnForceStop : els.btnClearCache;
    targetBtn.innerHTML = `<span class="btn-spinner"></span> Optimizando...`;
    els.optimizeRingFill.classList.add('optimize-active');

    setTimeout(() => {
        try {
            const resultStr = window.AndroidApp.optimizeApps(JSON.stringify(selectedPackages), actionType);
            const result = JSON.parse(resultStr);

            if (result.success) {
                const ramFormatted = formatBytes(result.ramFreed);
                const ownCacheFormatted = formatBytes(result.ownCacheFreed);

                let msg = "";
                if (actionType === 'force_stop') {
                    msg = `Detención de Aplicaciones Completada\n\n- Memoria RAM liberada: ${ramFormatted}\n\nNota: Habilite el servicio de accesibilidad para la detención forzada de segundo plano.`;
                } else {
                    msg = `Limpieza de Caché Completada\n\n- Caché de Ciserli eliminada: ${ownCacheFormatted}\n\nNota: Habilite el servicio de accesibilidad para el borrado automático de otras apps.`;
                }
                alert(msg);

                startScanAfterOptimization();
            } else {
                alert("Error al optimizar: " + (result.error || "Desconocido"));
                resetForceStopButton();
                resetClearCacheButton();
                els.optimizeRingFill.classList.remove('optimize-active');
            }
        } catch (err) {
            alert("Error durante la optimización: " + err.message);
            resetForceStopButton();
            resetClearCacheButton();
            els.optimizeRingFill.classList.remove('optimize-active');
        }
    }, 1000);
}

// Callback triggered by Android to report progress during accessibility cleanup
window.onCleanProgress = function (index, total, actionType) {
    const targetBtn = actionType === 'force_stop' ? els.btnForceStop : els.btnClearCache;
    const targetLabel = actionType === 'force_stop' ? 'Deteniendo' : 'Limpiando';

    if (index < total) {
        if (els.btnForceStop) els.btnForceStop.disabled = true;
        if (els.btnClearCache) els.btnClearCache.disabled = true;
        targetBtn.innerHTML = `<span class="btn-spinner"></span> ${targetLabel} (${index}/${total})...`;
        els.optimizeRingFill.classList.add('optimize-active');

        // Update dashboard score and progress display in real time
        const percent = Math.round((index / total) * 100);
        els.optimizeScore.textContent = percent;
        els.optimizeStatus.textContent = `${targetLabel} ${index + 1}/${total}...`;

        const progressPercent = percent / 100;
        const dashoffset = Math.max(0, Math.min(534, 534 - (534 * progressPercent)));
        els.optimizeRingFill.style.strokeDashoffset = dashoffset;
    } else {
        // Finished!
        resetForceStopButton();
        resetClearCacheButton();
        els.optimizeRingFill.classList.remove('optimize-active');

        const actionWord = actionType === 'force_stop' ? 'forzado el cierre' : 'limpiado las cachés';
        alert(`Acción Completada\n\nSe han ${actionWord} de todas las aplicaciones seleccionadas de forma automática.`);

        // Rescan to update the sizes
        startScanAfterOptimization();
    }
};

function startScanAfterOptimization() {
    // Slight timeout before scanning to allow OS processes to finish closing
    setTimeout(() => {
        startOptimizeScan();
    }, 1500);
}

