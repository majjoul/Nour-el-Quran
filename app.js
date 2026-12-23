const surahsList = [
    {id: 1, name: "الفاتحة", en: "Al-Fatihah", verses: 7, type: "مكية"},
    {id: 2, name: "البقرة", en: "Al-Baqarah", verses: 286, type: "مدنية"},
    {id: 3, name: "آل عمران", en: "Āl-‘Imrān", verses: 200, type: "مدنية"},
    {id: 4, name: "النساء", en: "An-Nisa", verses: 176, type: "مدنية"},
    {id: 5, name: "المائدة", en: "Al-Ma'idah", verses: 120, type: "مدنية"},
    {id: 6, name: "الأنعام", en: "Al-An'am", verses: 165, type: "مكية"},
    {id: 7, name: "الأعراف", en: "Al-A'raf", verses: 206, type: "مكية"},
    {id: 8, name: "الأنفال", en: "Al-Anfal", verses: 75, type: "مدنية"},
    {id: 9, name: "التوبة", en: "At-Tawbah", verses: 129, type: "مدنية"},
    {id: 10, name: "يونس", en: "Yunus", verses: 109, type: "مكية"},
    {id: 11, name: "هود", en: "Hud", verses: 123, type: "مكية"},
    {id: 12, name: "يوسف", en: "Yusuf", verses: 111, type: "مكية"},
    {id: 13, name: "الرعد", en: "Ar-Ra'd", verses: 43, type: "مدنية"},
    {id: 14, name: "إبراهيم", en: "Ibrahim", verses: 52, type: "مكية"},
    {id: 15, name: "الحجر", en: "Al-Hijr", verses: 99, type: "مكية"},
    {id: 16, name: "النحل", en: "An-Nahl", verses: 128, type: "مكية"},
    {id: 17, name: "الإسراء", en: "Al-Isra", verses: 111, type: "مكية"},
    {id: 18, name: "الكهف", en: "Al-Kahf", verses: 110, type: "مكية"},
    {id: 19, name: "مريم", en: "Maryam", verses: 98, type: "مكية"},
    {id: 20, name: "طه", en: "Ta-Ha", verses: 135, type: "مكية"},
    {id: 21, name: "الأنبياء", en: "Al-Anbiya", verses: 112, type: "مكية"},
    {id: 22, name: "الحج", en: "Al-Hajj", verses: 78, type: "مدنية"},
    {id: 23, name: "المؤمنون", en: "Al-Mu'minun", verses: 118, type: "مكية"},
    {id: 24, name: "النور", en: "An-Nur", verses: 64, type: "مدنية"},
    {id: 25, name: "الفرقان", en: "Al-Furqan", verses: 77, type: "مكية"},
    {id: 26, name: "الشعراء", en: "Ash-Shu'ara", verses: 227, type: "مكية"},
    {id: 27, name: "النمل", en: "An-Naml", verses: 93, type: "مكية"},
    {id: 28, name: "القصص", en: "Al-Qasas", verses: 88, type: "مكية"},
    {id: 29, name: "العنكبوت", en: "Al-Ankabut", verses: 69, type: "مكية"},
    {id: 30, name: "الروم", en: "Ar-Rum", verses: 60, type: "مكية"},
    {id: 31, name: "لقمان", en: "Luqman", verses: 34, type: "مكية"},
    {id: 32, name: "السجدة", en: "As-Sajdah", verses: 30, type: "مكية"},
    {id: 33, name: "الأحزاب", en: "Al-Ahzab", verses: 73, type: "مدنية"},
    {id: 34, name: "سبأ", en: "Saba", verses: 54, type: "مكية"},
    {id: 35, name: "فاطر", en: "Fatir", verses: 45, type: "مكية"},
    {id: 36, name: "يس", en: "Ya-Sin", verses: 83, type: "مكية"},
    {id: 37, name: "الصافات", en: "As-Saffat", verses: 182, type: "مكية"},
    {id: 38, name: "ص", en: "Sad", verses: 88, type: "مكية"},
    {id: 39, name: "الزمر", en: "Az-Zumar", verses: 75, type: "مكية"},
    {id: 40, name: "غافر", en: "Ghafir", verses: 85, type: "مكية"},
    {id: 41, name: "فصلت", en: "Fussilat", verses: 54, type: "مكية"},
    {id: 42, name: "الشورى", en: "Ash-Shura", verses: 53, type: "مكية"},
    {id: 43, name: "الزخرف", en: "Az-Zukhruf", verses: 89, type: "مكية"},
    {id: 44, name: "الدخان", en: "Ad-Dukhan", verses: 59, type: "مكية"},
    {id: 45, name: "الجاثية", en: "Al-Jathiyah", verses: 37, type: "مكية"},
    {id: 46, name: "الأحقاف", en: "Al-Ahqaf", verses: 35, type: "مكية"},
    {id: 47, name: "محمد", en: "Muhammad", verses: 38, type: "مدنية"},
    {id: 48, name: "الفتح", en: "Al-Fath", verses: 29, type: "مدنية"},
    {id: 49, name: "الحجرات", en: "Al-Hujurat", verses: 18, type: "مدنية"},
    {id: 50, name: "ق", en: "Qaf", verses: 45, type: "مكية"},
    {id: 51, name: "الذاريات", en: "Adh-Dhariyat", verses: 60, type: "مكية"},
    {id: 52, name: "الطور", en: "At-Tur", verses: 49, type: "مكية"},
    {id: 53, name: "النجم", en: "An-Najm", verses: 62, type: "مكية"},
    {id: 54, name: "القمر", en: "Al-Qamar", verses: 55, type: "مكية"},
    {id: 55, name: "الرحمن", en: "Ar-Rahman", verses: 78, type: "مدنية"},
    {id: 56, name: "الواقعة", en: "Al-Waqi'ah", verses: 96, type: "مكية"},
    {id: 57, name: "الحديد", en: "Al-Hadid", verses: 29, type: "مدنية"},
    {id: 58, name: "المجادلة", en: "Al-Mujadila", verses: 22, type: "مدنية"},
    {id: 59, name: "الحشر", en: "Al-Hashr", verses: 24, type: "مدنية"},
    {id: 60, name: "الممتحنة", en: "Al-Mumtahanah", verses: 13, type: "مدنية"},
    {id: 61, name: "الصف", en: "As-Saff", verses: 14, type: "مدنية"},
    {id: 62, name: "الجمعة", en: "Al-Jumu'ah", verses: 11, type: "مدنية"},
    {id: 63, name: "المنافقون", en: "Al-Munafiqun", verses: 11, type: "مدنية"},
    {id: 64, name: "التغابن", en: "At-Taghabun", verses: 18, type: "مدنية"},
    {id: 65, name: "الطلاق", en: "At-Talaq", verses: 12, type: "مدنية"},
    {id: 66, name: "التحريم", en: "At-Tahrim", verses: 12, type: "مدنية"},
    {id: 67, name: "الملك", en: "Al-Mulk", verses: 30, type: "مكية"},
    {id: 68, name: "القلم", en: "Al-Qalam", verses: 52, type: "مكية"},
    {id: 69, name: "الحاقة", en: "Al-Haqqah", verses: 52, type: "مكية"},
    {id: 70, name: "المعارج", en: "Al-Ma'arij", verses: 44, type: "مكية"},
    {id: 71, name: "نوح", en: "Nuh", verses: 28, type: "مكية"},
    {id: 72, name: "الجن", en: "Al-Jinn", verses: 28, type: "مكية"},
    {id: 73, name: "المزمل", en: "Al-Muzzammil", verses: 20, type: "مكية"},
    {id: 74, name: "المدثر", en: "Al-Muddaththir", verses: 56, type: "مكية"},
    {id: 75, name: "القيامة", en: "Al-Qiyamah", verses: 40, type: "مكية"},
    {id: 76, name: "الإنسان", en: "Al-Insan", verses: 31, type: "مدنية"},
    {id: 77, name: "المرسلات", en: "Al-Mursalat", verses: 50, type: "مكية"},
    {id: 78, name: "النبأ", en: "An-Naba", verses: 40, type: "مكية"},
    {id: 79, name: "النازعات", en: "An-Nazi'at", verses: 46, type: "مكية"},
    {id: 80, name: "عبس", en: "Abasa", verses: 42, type: "مكية"},
    {id: 81, name: "التكوير", en: "At-Takwir", verses: 29, type: "مكية"},
    {id: 82, name: "الانفطار", en: "Al-Infitar", verses: 19, type: "مكية"},
    {id: 83, name: "المطففين", en: "Al-Mutaffifin", verses: 36, type: "مكية"},
    {id: 84, name: "الانشقاق", en: "Al-Inshiqaq", verses: 25, type: "مكية"},
    {id: 85, name: "البروج", en: "Al-Buruj", verses: 22, type: "مكية"},
    {id: 86, name: "الطارق", en: "At-Tariq", verses: 17, type: "مكية"},
    {id: 87, name: "الأعلى", en: "Al-A'la", verses: 19, type: "مكية"},
    {id: 88, name: "الغاشية", en: "Al-Ghashiyah", verses: 26, type: "مكية"},
    {id: 89, name: "الفجر", en: "Al-Fajr", verses: 30, type: "مكية"},
    {id: 90, name: "البلد", en: "Al-Balad", verses: 20, type: "مكية"},
    {id: 91, name: "الشمس", en: "Ash-Shams", verses: 15, type: "مكية"},
    {id: 92, name: "الليل", en: "Al-Layl", verses: 21, type: "مكية"},
    {id: 93, name: "الضحى", en: "Ad-Duha", verses: 11, type: "مكية"},
    {id: 94, name: "الشرح", en: "Ash-Sharh", verses: 8, type: "مكية"},
    {id: 95, name: "التين", en: "At-Tin", verses: 8, type: "مكية"},
    {id: 96, name: "العلق", en: "Al-Alaq", verses: 19, type: "مكية"},
    {id: 97, name: "القدر", en: "Al-Qadr", verses: 5, type: "مكية"},
    {id: 98, name: "البينة", en: "Al-Bayyinah", verses: 8, type: "مدنية"},
    {id: 99, name: "الزلزلة", en: "Az-Zalzalah", verses: 8, type: "مدنية"},
    {id: 100, name: "العاديات", en: "Al-Adiyat", verses: 11, type: "مكية"},
    {id: 101, name: "القارعة", en: "Al-Qari'ah", verses: 11, type: "مكية"},
    {id: 102, name: "التكاثر", en: "At-Takathur", verses: 8, type: "مكية"},
    {id: 103, name: "العصر", en: "Al-Asr", verses: 3, type: "مكية"},
    {id: 104, name: "الهمزة", en: "Al-Humazah", verses: 9, type: "مكية"},
    {id: 105, name: "الفيل", en: "Al-Fil", verses: 5, type: "مكية"},
    {id: 106, name: "قريش", en: "Quraysh", verses: 4, type: "مكية"},
    {id: 107, name: "الماعون", en: "Al-Ma'un", verses: 7, type: "مكية"},
    {id: 108, name: "الكوثر", en: "Al-Kawthar", verses: 3, type: "مكية"},
    {id: 109, name: "الكافرون", en: "Al-Kafirun", verses: 6, type: "مكية"},
    {id: 110, name: "النصر", en: "An-Nasr", verses: 3, type: "مدنية"},
    {id: 111, name: "المسد", en: "Al-Masad", verses: 5, type: "مكية"},
    {id: 112, name: "الإخلاص", en: "Al-Ikhlas", verses: 4, type: "مكية"},
    {id: 113, name: "الفلق", en: "Al-Falaq", verses: 5, type: "مكية"},
    {id: 114, name: "الناس", en: "An-Nas", verses: 6, type: "مكية"}
];

const defaultRecitersList = [
    { name: "أنس العمادي", baseUrl: "https://media.way2quran.com/anas-al-emadi/hafs-an-asim/", ayahEdition: null },
    { name: "مشاري العفاسي", baseUrl: "https://server8.mp3quran.net/afs/", ayahEdition: "ar.alafasy" },
    { name: "ماهر المعيقلي", baseUrl: "https://server12.mp3quran.net/maher/", ayahEdition: "ar.mahermuaiqly" },
    { name: "ياسر الدوسري", baseUrl: "https://server11.mp3quran.net/yasser/", ayahEdition: "ar.yasseraldossari" },
    { name: "سعود الشريم", baseUrl: "https://server7.mp3quran.net/shur/", ayahEdition: "ar.saoodshuraym" },
    { name: "محمد أيوب", baseUrl: "https://server8.mp3quran.net/ayyub/", ayahEdition: "ar.muhammadayyoub" },
    { name: "محمد اللحيدان", baseUrl: "https://server8.mp3quran.net/lhdan/", ayahEdition: null },
    { name: "ناصر القطامي", baseUrl: "https://server6.mp3quran.net/qtm/", ayahEdition: null },
    { name: "هزاع البلوشي", baseUrl: "https://server11.mp3quran.net/hazza/", ayahEdition: null }
];

let stagedCustomReciters = [];
let recitersList = [...defaultRecitersList];
let editingReciterIndex = -1;

const defaultVersesPool = [
    { ayah: '" أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ "', ref: "سورة الرعد • آية رقم 28" },
    { ayah: '" فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا "', ref: "سورة الشرح • الآيتان 5 و6" },
    { ayah: '" وَقُل رَّبِّ زِدْنِي عِلْمًا "', ref: "سورة طه • آية رقم 114" },
    { ayah: '" وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ "', ref: "سورة الحديد • آية رقم 4" },
    { ayah: '" حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ "', ref: "سورة آل عمران • آية رقم 173" },
    { ayah: '" رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ "', ref: "سورة البقرة • آية رقم 201" },
    { ayah: '" وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا "', ref: "سورة الطلاق • آية رقم 2" }
];
const defaultAdhkarPool = [
    "سبحان الله وبحمده، سبحان الله العظيم",
    "لا إله إلا الله وحده لا شريك له",
    "أستغفر الله العظيم الذي لا إله إلا هو، الحي القيوم، وأتوب إليه",
    "اللهم صل وسلم على نبينا محمد",
    "لا حول ولا قوة إلا بالله العلي العظيم",
    "سبحان الله والحمد لله ولا إله إلا الله والله أكبر"
];

let versesPool = [...defaultVersesPool];
let adhkarPool = [...defaultAdhkarPool];
let activityLogs = [];
let announcementState = { active: false, text: '' };
let moderatorsServerList = [];

const SUPABASE_URL = "https://fcxztqcmjpqzdqecncxu.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjeHp0cWNtanBxemRxZWNuY3h1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0NjI0OTYsImV4cCI6MjExMjAzODQ5Nn0.yPeFv0HZ_uyuT8xwnxiutVIpI9WZM9KkMhGNaU1dxyE";
const COMMENTS_TABLE = "nour_quran_comments";
const SETTINGS_TABLE = "app_settings";
const MAINT_LOCAL_KEY = "nour_maint_state_v1";
const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const audioEl = document.getElementById('audioEl');
const ayahAudioEl = document.getElementById('ayahAudioEl');

let currentSurahId = 1;
let currentReciterIndex = Number(localStorage.getItem('nour_reciter_idx') || 0);
let savedReciterName = localStorage.getItem('nour_reciter_name') || '';

let adminGlobalMode = 'light';
let adminGlobalColor = '#153f34';
let verseIdx = 0;
let dhikrIdx = 0;
let currentArabicSize = 24;
let currentReaderAyahs = [];
let activeAyahNum = null;
let selectedRating = Number(localStorage.getItem('user_rating_6') || 0);
let activeModSession = null;
let previewVisitorLock = false;
let isMaintenanceActive = false;
let maintenanceMessageText = 'تنويه: التطبيق قيد الصيانة والتحسين حالياً';
let currentMaintenanceEndsAt = null;
let currentUpdateLabel = 'التحديث الجديد';
let lockedPages = [];
let introShownForCurrentMaintCycle = false;
let maintenanceRealtimeChannel = null;
let showDownloadedOnly = false;
let offlineAudioMeta = JSON.parse(localStorage.getItem('nour_offline_audio_meta_v1') || '[]');
let currentPickerItems = [];
let currentPickerOnSelect = null;
let isClosingSelect = false;
let activePromptResolver = null;
let activePromptFields = [];

const OFFLINE_AUDIO_CACHE = 'nour-el-quran-offline-audio-v1';

const escapeHtml = (str) => String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/[ٱأإآ]/g, 'ا').toLowerCase();

function showAppNotice(msg) {
    const el = document.getElementById('appToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => el.classList.remove('show'), 3800);
}

function persistMaintenanceLocalSnapshot() {
    try {
        localStorage.setItem(MAINT_LOCAL_KEY, JSON.stringify({
            active: Boolean(isMaintenanceActive),
            message: maintenanceMessageText,
            endsAt: currentMaintenanceEndsAt,
            updateLabel: currentUpdateLabel,
            lockedPages: Array.isArray(lockedPages) ? lockedPages : [],
            savedAt: Date.now()
        }));
    } catch (_) {}
}

function hydrateMaintenanceLocalSnapshot() {
    try {
        const raw = localStorage.getItem(MAINT_LOCAL_KEY);
        if (!raw) return;
        const snap = JSON.parse(raw);
        if (!snap || typeof snap !== 'object') return;
        const expired = snap.endsAt && new Date(snap.endsAt).getTime() <= Date.now();
        if (expired) {
            applyMaintenanceUI(false, snap.message || maintenanceMessageText, null, snap.updateLabel || currentUpdateLabel, [], false);
            return;
        }
        applyMaintenanceUI(
            Boolean(snap.active),
            snap.message || maintenanceMessageText,
            snap.endsAt || null,
            snap.updateLabel || currentUpdateLabel,
            snap.lockedPages || [],
            false
        );
    } catch (_) {}
}

function resolveAdminColorRole(session) {
    if (!session) return null;
    if (session.role_key === 'owner') return 'owner';
    const combined = `${session.role_key || ''} ${session.role_label || ''}`.toLowerCase();
    if (combined.includes('مسؤول عام') || combined.includes('general') || combined.includes('عام') || combined.includes('نائب') || combined.includes('admin')) {
        return 'general';
    }
    return 'moderator';
}

function syncAdminDrawerRoleTheme() {
    const panel = document.getElementById('adminDrawer');
    if (!panel) return;
    const roleTheme = resolveAdminColorRole(activeModSession);
    if (roleTheme) panel.setAttribute('data-admin-role', roleTheme);
    else panel.removeAttribute('data-admin-role');
}

function toggleVisitorLockPreview() {
    previewVisitorLock = !previewVisitorLock;
    const btn = document.getElementById('previewVisitorLockBtn');
    if (btn) btn.textContent = previewVisitorLock ? 'إيقاف معاينة الزائر' : 'معاينة قفل الزائر';
    refreshPageLockViews();
    if (previewVisitorLock) {
        const firstLocked = ['reader', 'listen', 'rating'].find(t => isPageLockedForVisitor(t));
        if (firstLocked) {
            document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
            const map = { reader: 'pageReader', listen: 'pageListen', rating: 'pageRating' };
            document.getElementById(map[firstLocked]).classList.add('active-page');
        }
    }
    showAppNotice(previewVisitorLock ? 'وضع معاينة قفل الزوار مفعّل' : 'تم إيقاف معاينة قفل الزوار');
}

function openAppPromptModal({ title, description, fields = [], confirmText = 'تأكيد', danger = false }) {
    return new Promise((resolve) => {
        activePromptResolver = resolve;
        activePromptFields = fields;
        document.getElementById('appPromptTitle').textContent = title || 'تأكيد الإجراء';
        const descEl = document.getElementById('appPromptDesc');
        descEl.textContent = description || '';
        descEl.style.display = description ? 'block' : 'none';

        const fieldsWrap = document.getElementById('appPromptFields');
        fieldsWrap.innerHTML = '';
        fields.forEach((f, idx) => {
            const box = document.createElement('div');
            box.style.display = 'flex';
            box.style.flexDirection = 'column';
            box.style.gap = '4px';
            if (f.label) {
                const lbl = document.createElement('label');
                lbl.className = 'app-prompt-label';
                lbl.textContent = f.label;
                box.appendChild(lbl);
            }
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'admin-input';
            inp.id = `appPromptField_${idx}`;
            inp.value = f.value ?? '';
            inp.placeholder = f.placeholder ?? '';
            inp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    submitAppPromptModal();
                }
            });
            box.appendChild(inp);
            fieldsWrap.appendChild(box);
        });

        const confirmBtn = document.getElementById('appPromptConfirmBtn');
        confirmBtn.textContent = confirmText;
        confirmBtn.className = danger ? 'action-pill-btn danger' : 'action-pill-btn';

        const modal = document.getElementById('appPromptModal');
        modal.classList.remove('closing');
        modal.classList.add('open');
        setTimeout(() => {
            document.getElementById('appPromptField_0')?.focus();
        }, 60);
    });
}

function submitAppPromptModal() {
    const values = activePromptFields.map((_, idx) => document.getElementById(`appPromptField_${idx}`)?.value ?? '');
    closeAppPromptModal(activePromptFields.length === 1 ? values[0] : values);
}

function closeAppPromptModal(result) {
    const modal = document.getElementById('appPromptModal');
    const resolver = activePromptResolver;
    activePromptResolver = null;
    activePromptFields = [];
    if (modal && modal.classList.contains('open')) {
        modal.classList.add('closing');
        setTimeout(() => {
            modal.classList.remove('open');
            modal.classList.remove('closing');
        }, 180);
    }
    if (typeof resolver === 'function') resolver(result);
}

function syncAccordionLabel(grp) {
    if (!grp) return;
    const txtEl = grp.querySelector('.accordion-state-text');
    if (txtEl) txtEl.textContent = grp.classList.contains('open') ? 'غلق' : 'فتح';
}

function toggleAccordion(groupId) {
    const grp = document.getElementById(groupId);
    if (!grp) return;
    grp.classList.toggle('open');
    syncAccordionLabel(grp);
}

async function refreshActivityLogFromServer() {
    const wrap = document.getElementById('activityLogList');
    if (!wrap) return;
    if (!supabaseClient || activeModSession?.role_key !== 'owner') {
        activityLogs = [];
        wrap.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);text-align:center;">سجل التغييرات متاح للمالك من قاعدة البيانات</div>';
        return;
    }
    const { data, error } = await supabaseClient.rpc('get_activity_logs_owner', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password
    });
    if (error || !Array.isArray(data)) {
        wrap.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);text-align:center;">تعذر تحميل السجل</div>';
        return;
    }
    activityLogs = data.map(row => ({
        actor: row.actor_code,
        actionText: row.action_text,
        timeLabel: row.created_at ? new Date(row.created_at).toLocaleString('ar-EG-u-ca-gregory', { dateStyle: 'short', timeStyle: 'short' }) : ''
    }));
    if (!activityLogs.length) {
        wrap.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);text-align:center;">لا توجد تغييرات مسجلة بعد</div>';
        return;
    }
    wrap.innerHTML = activityLogs.map(item => `
        <div class="log-item">
            <span><strong>${escapeHtml(item.actor)}:</strong> ${escapeHtml(item.actionText)}</span>
            <span style="color:var(--text-muted);white-space:nowrap;">${escapeHtml(item.timeLabel)}</span>
        </div>
    `).join('');
}

function clearActivityLog() {
    activityLogs = [];
    const wrap = document.getElementById('activityLogList');
    if (wrap) wrap.innerHTML = '<div style="font-size:0.78rem;color:var(--text-muted);text-align:center;">تم غلق وعرض السجل محلياً</div>';
}

function syncAnnouncementDraft() {
    announcementState = {
        active: Boolean(document.getElementById('adminAnnouncementToggle')?.checked),
        text: (document.getElementById('adminAnnouncementInput')?.value || '').trim()
    };
    applyAnnouncementBanner();
}

function syncMaintenanceDraft() {
    const active = Boolean(document.getElementById('adminMaintenanceToggle')?.checked);
    const msg = (document.getElementById('adminMaintenanceMsg')?.value || '').trim();
    const mins = Number(document.getElementById('adminMaintenanceMins')?.value || 0);
    const upd = (document.getElementById('adminUpdateLabel')?.value || '').trim() || currentUpdateLabel || 'التحديث الجديد';
    const endsAt = active && mins > 0 ? new Date(Date.now() + mins * 60000).toISOString() : null;
    applyMaintenanceUI(active, msg || maintenanceMessageText, endsAt, upd, undefined, false);
}

function applyAnnouncementBanner() {
    const bar = document.getElementById('announcementBanner');
    const textEl = document.getElementById('announcementBannerText');
    const toggle = document.getElementById('adminAnnouncementToggle');
    const input = document.getElementById('adminAnnouncementInput');
    if (toggle) toggle.checked = Boolean(announcementState.active);
    if (input && document.activeElement !== input) input.value = announcementState.text || '';
    if (!bar || !textEl) return;
    const dismissed = sessionStorage.getItem('nour_ann_dismissed') === announcementState.text;
    if (announcementState.active && announcementState.text && !dismissed) {
        textEl.textContent = announcementState.text;
        bar.classList.add('show');
    } else {
        bar.classList.remove('show');
    }
}

function dismissAnnouncementBanner() {
    sessionStorage.setItem('nour_ann_dismissed', announcementState.text || '');
    document.getElementById('announcementBanner')?.classList.remove('show');
}

function normalizeDailyVerses(raw) {
    let arr = raw;
    if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch (_) { arr = []; } }
    if (!Array.isArray(arr) || !arr.length) return [...defaultVersesPool];
    const clean = arr.map(v => {
        if (!v || typeof v !== 'object') return null;
        const ayah = String(v.ayah || '').trim();
        const ref = String(v.ref || '').trim();
        if (!ayah || !ref) return null;
        return { ayah, ref };
    }).filter(Boolean);
    return clean.length ? clean : [...defaultVersesPool];
}

function normalizeDailyAdhkar(raw) {
    let arr = raw;
    if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch (_) { arr = []; } }
    if (!Array.isArray(arr) || !arr.length) return [...defaultAdhkarPool];
    const clean = arr.map(d => String(d || '').trim()).filter(Boolean);
    return clean.length ? clean : [...defaultAdhkarPool];
}

function renderDailyWidgets() {
    verseIdx = verseIdx % versesPool.length;
    dhikrIdx = dhikrIdx % adhkarPool.length;
    if (versesPool[verseIdx]) {
        document.getElementById('dailyVerseText').textContent = versesPool[verseIdx].ayah;
        document.getElementById('dailyVerseRef').textContent = versesPool[verseIdx].ref;
    }
    if (adhkarPool[dhikrIdx]) {
        document.getElementById('dhikrText').textContent = adhkarPool[dhikrIdx];
    }
}

function renderAdminDailyContent() {
    const vList = document.getElementById('adminVersesList');
    const dList = document.getElementById('adminAdhkarList');
    if (vList) {
        vList.innerHTML = versesPool.map((v, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed var(--border-color);">
                <span style="min-width:0;">${escapeHtml(v.ayah)} <small style="color:var(--text-muted);">(${escapeHtml(v.ref)})</small></span>
                <button type="button" class="action-pill-btn secondary" onclick="removeDailyVerseAdmin(${i})">حذف</button>
            </div>
        `).join('');
    }
    if (dList) {
        dList.innerHTML = adhkarPool.map((d, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed var(--border-color);">
                <span style="min-width:0;">${escapeHtml(d)}</span>
                <button type="button" class="action-pill-btn secondary" onclick="removeDailyDhikrAdmin(${i})">حذف</button>
            </div>
        `).join('');
    }
}

function addDailyVerseAdmin() {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    const ayahRaw = (document.getElementById('newVerseTextInput')?.value || '').trim();
    let surahName = (document.getElementById('newVerseSurahInput')?.value || '').trim();
    const verseNum = Number(document.getElementById('newVerseNumInput')?.value || 0);

    if (!ayahRaw || !surahName || !verseNum || verseNum < 1) {
        showAppNotice('أدخل نص الآية واسم السورة ورقم الآية بشكل صحيح');
        return;
    }
    if (!surahName.startsWith('سورة')) surahName = `سورة ${surahName}`;
    const formattedAyah = ayahRaw.startsWith('"') ? ayahRaw : `" ${ayahRaw} "`;
    const ref = `${surahName} • آية رقم ${verseNum}`;

    versesPool.unshift({ ayah: formattedAyah, ref });
    document.getElementById('newVerseTextInput').value = '';
    document.getElementById('newVerseSurahInput').value = '';
    document.getElementById('newVerseNumInput').value = '';
    verseIdx = 0;
    renderDailyWidgets();
    renderAdminDailyContent();
    showAppNotice('تمت الإضافة — اضغط «حفظ للجميع» لنشرها لجميع الزوار');
}

function removeDailyVerseAdmin(idx) {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    if (versesPool.length <= 1) { showAppNotice('يجب إبقاء آية واحدة على الأقل'); return; }
    versesPool.splice(idx, 1);
    verseIdx = 0;
    renderDailyWidgets();
    renderAdminDailyContent();
    showAppNotice('تم الحذف — اضغط «حفظ للجميع» لاعتماده');
}

function addDailyDhikrAdmin() {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    const txt = (document.getElementById('newDhikrTextInput')?.value || '').trim();
    if (!txt) { showAppNotice('اكتب نص الذكر الجديد أولاً'); return; }
    adhkarPool.unshift(txt);
    document.getElementById('newDhikrTextInput').value = '';
    dhikrIdx = 0;
    renderDailyWidgets();
    renderAdminDailyContent();
    showAppNotice('تمت الإضافة — اضغط «حفظ للجميع» لنشره لجميع الزوار');
}

function removeDailyDhikrAdmin(idx) {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    if (adhkarPool.length <= 1) { showAppNotice('يجب إبقاء ذكر واحد على الأقل'); return; }
    adhkarPool.splice(idx, 1);
    dhikrIdx = 0;
    renderDailyWidgets();
    renderAdminDailyContent();
    showAppNotice('تم الحذف — اضغط «حفظ للجميع» لاعتماده');
}

const PENALTY_TYPES = [
    { value: 'warning', label: 'تنبيه رسمي' },
    { value: 'freeze_perms', label: 'تجميد مؤقت للصلاحيات' },
    { value: 'restrict_publish', label: 'تقييد الحفظ/النشر مؤقتاً' },
    { value: 'demote', label: 'تخفيض الرتبة أو الصلاحيات' },
    { value: 'suspend', label: 'إيقاف الحساب مؤقتاً' }
];

function getPenaltyStatusLabel(status) {
    const map = {
        active: { text: 'نشط', cls: '' },
        warning: { text: 'منبّه', cls: 'warn' },
        freeze_perms: { text: 'تجميد صلاحيات', cls: 'warn' },
        restrict_publish: { text: 'تقييد نشر', cls: 'warn' },
        demote: { text: 'تخفيض رتبة', cls: 'warn' },
        suspend: { text: 'موقوف مؤقتاً', cls: 'danger' },
        dismissed: { text: 'مفصول', cls: 'danger' }
    };
    return map[status] || map.active;
}

async function loadModeratorsList() {
    if (!supabaseClient || activeModSession?.role_key !== 'owner') {
        moderatorsServerList = [];
        renderModeratorsList();
        return;
    }
    const { data, error } = await supabaseClient.rpc('list_moderators_owner', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password
    });
    if (error || !Array.isArray(data)) {
        showAppNotice(error?.message || 'تعذر جلب قائمة المشرفين');
        return;
    }
    moderatorsServerList = data.map(m => ({
        mod_code: m.mod_code,
        role_key: m.role_key,
        role_label: m.role_label || m.role_key || 'مشرف',
        status: m.status || 'active',
        penalty_reason: m.penalty_reason || '',
        penalty_until: m.penalty_until || null
    }));
    updateAdminStatsUI();
    renderModeratorsList();
}

async function addModeratorOnServer() {
    if (!activeModSession || activeModSession.role_key !== 'owner' || !supabaseClient) {
        showAppNotice('هذا الإجراء للمالك فقط');
        return;
    }
    const mod_code = (document.getElementById('newModCodeInput')?.value || '').trim();
    const role_label = (document.getElementById('newModLabelInput')?.value || '').trim() || 'مشرف';
    const password = (document.getElementById('newModPassInput')?.value || '').trim();
    if (!mod_code || password.length < 4) {
        showAppNotice('أدخل مُعرّف المشرف وكلمة مرور (4 أحرف على الأقل)');
        return;
    }
    const { data, error } = await supabaseClient.rpc('add_moderator_owner', {
        p_owner_code: activeModSession.mod_code,
        p_owner_password: activeModSession.password,
        p_mod_code: mod_code,
        p_password: password,
        p_role_label: role_label,
        p_allowed_sections: ['theme', 'maintenance', 'comments']
    });
    if (error || !data?.ok) {
        showAppNotice(data?.error || error?.message || 'تعذر إضافة المشرف');
        return;
    }
    document.getElementById('newModCodeInput').value = '';
    document.getElementById('newModLabelInput').value = '';
    document.getElementById('newModPassInput').value = '';
    await loadModeratorsList();
    await refreshActivityLogFromServer();
    showAppNotice(`تم حفظ حساب المشرف ${mod_code} في قاعدة البيانات`);
}

function renderModeratorsList() {
    const wrap = document.getElementById('moderatorsListWrap');
    if (!wrap) return;
    if (!moderatorsServerList.length) {
        wrap.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);text-align:center;">لا يوجد مشرفون في قاعدة البيانات بعد.</div>';
        return;
    }
    wrap.innerHTML = moderatorsServerList.map((m, idx) => {
        const st = getPenaltyStatusLabel(m.status);
        const penaltyInfo = m.penalty_reason
            ? `<div style="font-size:0.76rem;color:var(--text-muted);">السبب: ${escapeHtml(m.penalty_reason)}${m.penalty_until ? ` • المدة: ${escapeHtml(m.penalty_until)}` : ''}</div>`
            : '';
        const isSelfOwner = m.mod_code === activeModSession?.mod_code;
        const btns = isSelfOwner
            ? '<span style="font-size:0.75rem;color:var(--text-muted);">حسابك الحالي</span>'
            : `<button type="button" class="action-pill-btn secondary" onclick="openPenaltyPicker(${idx})">تطبيق عقاب</button>
               ${m.status !== 'active' ? `<button type="button" class="action-pill-btn" onclick="restoreModerator(${idx})">رفع العقوبة / تفعيل</button>` : ''}
               ${m.status !== 'dismissed' ? `<button type="button" class="action-pill-btn danger" onclick="dismissModerator(${idx})">فصل</button>` : ''}`;
        return `
            <div class="mod-card-item">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <div>
                        <strong>${escapeHtml(m.mod_code)}</strong>
                        <span style="font-size:0.8rem;color:var(--text-muted);"> (${escapeHtml(m.role_label)})</span>
                    </div>
                    <span class="status-badge ${st.cls}">${st.text}</span>
                </div>
                ${penaltyInfo}
                <div style="display:flex;gap:6px;flex-wrap:wrap;">${btns}</div>
            </div>
        `;
    }).join('');
}

async function setModStatusOnServer(modCode, status, reason, until) {
    if (!supabaseClient || activeModSession?.role_key !== 'owner') return false;
    const { data, error } = await supabaseClient.rpc('set_moderator_status_owner', {
        p_owner_code: activeModSession.mod_code,
        p_owner_password: activeModSession.password,
        p_target_mod_code: modCode,
        p_status: status,
        p_reason: reason || '',
        p_until: until || null
    });
    if (error || !data?.ok) {
        showAppNotice(data?.error || error?.message || 'تعذر تحديث حالة المشرف');
        return false;
    }
    await loadModeratorsList();
    await refreshActivityLogFromServer();
    return true;
}

function openPenaltyPicker(modIdx) {
    const mod = moderatorsServerList[modIdx];
    if (!mod) return;
    openAppSelectModal({
        title: `اختيار عقوبة للمشرف: ${mod.mod_code}`,
        searchable: false,
        selectedValue: '',
        items: PENALTY_TYPES,
        onSelect: async (penaltyKey) => {
            const res = await openAppPromptModal({
                title: `تطبيق عقوبة على ${mod.mod_code}`,
                description: 'حدد سبب العقوبة ومدتها ليتم حفظها في سجل الإدارة.',
                confirmText: 'تطبيق العقوبة',
                fields: [
                    { label: 'سبب العقوبة', value: 'مخالفة التعليمات الإدارية', placeholder: 'اكتب السبب' },
                    { label: 'المدة', value: '24 ساعة', placeholder: 'مثال: 24 ساعة / 3 أيام / مفتوح' }
                ]
            });
            if (!Array.isArray(res)) return;
            const reason = String(res[0] || '').trim();
            const duration = String(res[1] || '').trim();
            const ok = await setModStatusOnServer(mod.mod_code, penaltyKey, reason, duration);
            if (ok) showAppNotice(`تم تطبيق العقوبة على ${mod.mod_code} في الخادم`);
        }
    });
}

async function restoreModerator(modIdx) {
    const mod = moderatorsServerList[modIdx];
    if (!mod) return;
    const ok = await setModStatusOnServer(mod.mod_code, 'active', '', null);
    if (ok) showAppNotice(`تمت إعادة تفعيل ${mod.mod_code}`);
}

async function dismissModerator(modIdx) {
    const mod = moderatorsServerList[modIdx];
    if (!mod) return;
    const reason = await openAppPromptModal({
        title: `تأكيد فصل المشرف (${mod.mod_code})`,
        description: 'سيتم إيقاف صلاحيات هذا المشرف فوراً. اكتب سبب الفصل للتأكيد:',
        confirmText: 'تأكيد الفصل',
        danger: true,
        fields: [
            { label: 'سبب الفصل', value: 'إنهاء مهمة الإشراف', placeholder: 'سبب الفصل' }
        ]
    });
    if (reason === null) return;
    const ok = await setModStatusOnServer(mod.mod_code, 'dismissed', String(reason || '').trim() || 'فصل من الإشراف', 'دائم');
    if (ok) showAppNotice(`تم فصل المشرف ${mod.mod_code}`);
}

function updateAdminStatsUI(commentsRows) {
    const cEl = document.getElementById('statCommentsCount');
    const rEl = document.getElementById('statAvgRating');
    const sEl = document.getElementById('statCustomReciters');
    const mEl = document.getElementById('statActiveMods');
    if (sEl) sEl.textContent = String(stagedCustomReciters.length);
    if (mEl) mEl.textContent = String(moderatorsServerList.filter(x => x.status !== 'dismissed' && x.status !== 'suspend').length);
    if (Array.isArray(commentsRows)) {
        if (cEl) cEl.textContent = String(commentsRows.length);
        const rated = commentsRows.map(x => Number(x.rating)).filter(n => n > 0);
        const avg = rated.length ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1) : '0.0';
        if (rEl) rEl.textContent = avg;
    }
}

function getSurahAudioUrl(surahId, reciterObj) {
    const r = reciterObj || recitersList[currentReciterIndex] || recitersList[0];
    const padded = String(Number(surahId) || 1).padStart(3, '0');
    return `${sanitizeBaseUrl(r.baseUrl)}${padded}.mp3`;
}

function getFilteredSurahs() {
    if (!showDownloadedOnly) return surahsList;
    const downloadedIds = new Set(offlineAudioMeta.map(x => Number(x.surahId)));
    return surahsList.filter(s => downloadedIds.has(Number(s.id)));
}

function getFilteredReciters() {
    if (!showDownloadedOnly) return recitersList;
    const downloadedNames = new Set(offlineAudioMeta.map(x => String(x.reciterName || '').trim()));
    return recitersList.filter(r => downloadedNames.has(String(r.name || '').trim()));
}

function syncDownloadedFilterButtons() {
    document.getElementById('recorderDownloadedToggleBtn')?.classList.toggle('active-filter', showDownloadedOnly);
    document.getElementById('barDownloadedToggleBtn')?.classList.toggle('active-filter', showDownloadedOnly);
}

function toggleDownloadedOnlyMode() {
    const nextState = !showDownloadedOnly;
    if (nextState && !offlineAudioMeta.length) { showAppNotice('لا توجد سور أو شيوخ محمّلين بعد'); return; }
    showDownloadedOnly = nextState;
    syncDownloadedFilterButtons();
    syncPlayerLabels();
    showAppNotice(showDownloadedOnly ? 'تم إظهار السور والشيوخ المحمّلين فقط' : 'تم إظهار جميع السور والشيوخ');
}

function persistOfflineMeta() {
    localStorage.setItem('nour_offline_audio_meta_v1', JSON.stringify(offlineAudioMeta));
    if (showDownloadedOnly && !offlineAudioMeta.length) showDownloadedOnly = false;
    syncDownloadedFilterButtons();
    refreshOfflineCacheButtons();
    updateHomeDownloadedLabel();
    syncPlayerLabels();
}

function updateHomeDownloadedLabel() {
    const subEl = document.getElementById('homeDownloadedSub');
    if (!subEl) return;
    const uniqueSurahs = new Set(offlineAudioMeta.map(x => Number(x.surahId))).size;
    const uniqueReciters = new Set(offlineAudioMeta.map(x => String(x.reciterName || '').trim())).size;
    subEl.textContent = offlineAudioMeta.length ? `${uniqueSurahs} سور • ${uniqueReciters} شيوخ محمّلين` : 'تلاوات وتحميل السور والشيوخ';
}

function isSurahCachedOffline(surahId, reciterName) {
    const sid = Number(surahId);
    const rName = String(reciterName || (recitersList[currentReciterIndex]?.name || '')).trim();
    return offlineAudioMeta.some(item => Number(item.surahId) === sid && String(item.reciterName).trim() === rName);
}

function setDownloadBtnIconState(btn, isCached) {
    if (!btn) return;
    btn.classList.toggle('cached', Boolean(isCached));
    btn.innerHTML = isCached
        ? '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';
}

function refreshOfflineCacheButtons() {
    const surah = surahsList.find(s => s.id === Number(currentSurahId)) || surahsList[0];
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    const cached = isSurahCachedOffline(surah.id, reciter.name);
    setDownloadBtnIconState(document.getElementById('offlineSaveSurahBtn'), cached);
    setDownloadBtnIconState(document.getElementById('offlineSaveSurahReaderBtn'), cached);
    const statusEl = document.getElementById('offlineCacheStatusText');
    if (statusEl) {
        const uniqueSurahs = new Set(offlineAudioMeta.map(x => Number(x.surahId))).size;
        const uniqueReciters = new Set(offlineAudioMeta.map(x => String(x.reciterName || '').trim())).size;
        statusEl.textContent = cached
            ? `سورة ${surah.name} والشيخ ${reciter.name} ضمن المحمّل (${uniqueSurahs} سور • ${uniqueReciters} شيوخ)`
            : `المحمّل حالياً: ${uniqueSurahs} سور • ${uniqueReciters} شيوخ`;
    }
}

async function toggleOfflineCacheCurrentSurah() {
    const surah = surahsList.find(s => s.id === Number(currentSurahId)) || surahsList[0];
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    const audioUrl = getSurahAudioUrl(surah.id, reciter);
    if (!('caches' in window)) { showAppNotice('المتصفح لا يدعم التخزين بدون نت'); return; }
    try {
        const cache = await caches.open(OFFLINE_AUDIO_CACHE);
        if (isSurahCachedOffline(surah.id, reciter.name)) {
            await cache.delete(audioUrl);
            offlineAudioMeta = offlineAudioMeta.filter(item => !(Number(item.surahId) === surah.id && String(item.reciterName).trim() === reciter.name.trim()));
            persistOfflineMeta();
            showAppNotice(`تمت إزالة سورة ${surah.name} والشيخ ${reciter.name} من المحمّل`);
            return;
        }
        showAppNotice(`جاري تحميل سورة ${surah.name} بصوت ${reciter.name}...`);
        const resp = await fetch(audioUrl);
        if (!resp || !resp.ok) { showAppNotice('تعذر تحميل ملف الصوت'); return; }
        await cache.put(audioUrl, resp);
        offlineAudioMeta = offlineAudioMeta.filter(item => !(Number(item.surahId) === surah.id && String(item.reciterName).trim() === reciter.name.trim()));
        offlineAudioMeta.unshift({ surahId: surah.id, surahName: surah.name, reciterName: reciter.name, url: audioUrl, savedAt: Date.now() });
        persistOfflineMeta();
        showAppNotice(`تم حفظ سورة ${surah.name} والشيخ ${reciter.name}`);
    } catch (_) { showAppNotice('تعذر تحميل التلاوة حالياً'); }
}

async function clearAllOfflineAudioCache() {
    if ('caches' in window) { try { await caches.delete(OFFLINE_AUDIO_CACHE); } catch (_) {} }
    offlineAudioMeta = [];
    showDownloadedOnly = false;
    persistOfflineMeta();
    showAppNotice('تم مسح جميع السور والشيوخ المحمّلين');
}

function normalizeLockedPages(raw) {
    let arr = raw;
    if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch (_) { arr = []; } }
    if (!Array.isArray(arr)) return [];
    const valid = ['all', 'reader', 'listen', 'rating'];
    return [...new Set(arr.map(x => String(x || '').trim().toLowerCase()).filter(x => valid.includes(x)))];
}

function isPageLockedForVisitor(tabName) {
    if (!isMaintenanceActive) return false;
    if (!Array.isArray(lockedPages) || !lockedPages.length) return false;
    const matchesLock = lockedPages.includes('all') || lockedPages.includes(tabName);
    if (!matchesLock) return false;
    if (activeModSession?.role_key === 'owner' && !previewVisitorLock) return false;
    return true;
}

function renderLockedPagesChips() {
    document.querySelectorAll('#lockedPagesChips .lock-page-chip').forEach(btn => {
        btn.classList.toggle('active', lockedPages.includes(btn.getAttribute('data-page')));
    });
}

function toggleLockedPage(pageKey) {
    const key = String(pageKey || '').trim().toLowerCase();
    if (!key) return;
    if (key === 'all') lockedPages = lockedPages.includes('all') ? [] : ['all'];
    else {
        lockedPages = lockedPages.filter(x => x !== 'all');
        if (lockedPages.includes(key)) lockedPages = lockedPages.filter(x => x !== key);
        else lockedPages.push(key);
    }
    renderLockedPagesChips();
    refreshPageLockViews();
}

function refreshPageLockViews() {
    const pageNames = { reader: 'المصحف', listen: 'الاستماع', rating: 'التقييم' };
    ['reader', 'listen', 'rating'].forEach(tab => {
        const locked = isPageLockedForVisitor(tab);
        document.querySelectorAll(`[data-nav-target="${tab}"]`).forEach(el => {
            el.classList.toggle('locked-nav', locked);
            el.setAttribute('aria-disabled', locked ? 'true' : 'false');
        });
        document.querySelectorAll(`[data-lock-badge="${tab}"]`).forEach(badge => {
            badge.style.display = locked ? 'inline-block' : 'none';
        });
    });

    if (isPageLockedForVisitor('listen')) {
        audioEl.pause();
        setPlayIcon(false);
    }
    if (isPageLockedForVisitor('reader')) {
        stopAyahAudio();
    }

    const activeSecId = document.querySelector('.page-section.active-page')?.id || '';
    const activeTabMap = { pageReader: 'reader', pageListen: 'listen', pageRating: 'rating' };
    const currentTab = activeTabMap[activeSecId];
    if (currentTab && isPageLockedForVisitor(currentTab)) {
        document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
        document.getElementById('pageHome')?.classList.add('active-page');
        document.querySelectorAll('.sidebar-nav-btn, .mobile-nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === 'home');
        });
        showAppNotice(`صفحة ${pageNames[currentTab]} مغلقة حالياً بسبب الصيانة`);
    }

    [
        { tab: 'reader', noticeId: 'pageLockNoticeReader', msgId: 'pageLockMsgReader', wrapId: 'readerContentWrap' },
        { tab: 'listen', noticeId: 'pageLockNoticeListen', msgId: 'pageLockMsgListen', wrapId: 'listenContentWrap' },
        { tab: 'rating', noticeId: 'pageLockNoticeRating', msgId: 'pageLockMsgRating', wrapId: 'ratingContentWrap' }
    ].forEach(cfg => {
        const locked = isPageLockedForVisitor(cfg.tab);
        const noticeEl = document.getElementById(cfg.noticeId);
        const msgEl = document.getElementById(cfg.msgId);
        const wrapEl = document.getElementById(cfg.wrapId);
        if (noticeEl) noticeEl.style.display = locked ? 'block' : 'none';
        if (msgEl) msgEl.textContent = `${maintenanceMessageText} — صفحة ${pageNames[cfg.tab]} مقفلة حالياً.`;
        if (wrapEl) wrapEl.style.display = locked ? 'none' : '';
    });
}

function applyModeratorDrawerPermissions() {
    syncAdminDrawerRoleTheme();
    const show = (id, cond, disp = 'block') => {
        const el = document.getElementById(id);
        if (el) el.style.display = cond ? disp : 'none';
    };

    if (!activeModSession) {
        previewVisitorLock = false;
        show('modSessionBanner', false);
        show('previewVisitorLockBtn', false);
        show('modLoginBox', true, 'block');
        ['secStats','secThemeUpdate','secMaintAnn','secDailyContent','secReciters','secModerators','secLogs','adminCommentsBtn','adminActionButtons'].forEach(id => show(id, false));
        return;
    }

    const isOwner = activeModSession.role_key === 'owner';
    show('previewVisitorLockBtn', isOwner, 'inline-flex');
    const isDemoted = activeModSession.status === 'demote';
    const allowed = Array.isArray(activeModSession.allowed_sections) ? activeModSession.allowed_sections : [];
    const canTheme = isOwner || allowed.includes('theme');
    const canMaint = isOwner || (!isDemoted && allowed.includes('maintenance'));
    const canUpdate = isOwner || (!isDemoted && allowed.includes('update'));
    const canReciters = isOwner || (!isDemoted && allowed.includes('reciters'));
    const canComments = isOwner || (!isDemoted && allowed.includes('comments'));
    const canSaveAnything = canTheme || canMaint || canUpdate || canReciters || isOwner;

    show('modSessionBanner', true, 'flex');
    const stBadge = activeModSession.status && activeModSession.status !== 'active'
        ? ` • ${getPenaltyStatusLabel(activeModSession.status).text}`
        : '';
    const bannerText = document.getElementById('modSessionText');
    if (bannerText) bannerText.textContent = `${activeModSession.mod_code} • ${activeModSession.role_label || activeModSession.role_key}${stBadge}`;
    show('modLoginBox', false);

    show('secStats', true);
    show('secThemeUpdate', canTheme || canUpdate);
    show('modThemeRow', canTheme, 'flex');
    show('modModeRow', canTheme, 'flex');
    show('ownerOnlyUpdateRow', canUpdate, 'flex');

    show('secMaintAnn', canTheme || canMaint);
    show('modAnnouncementRow', canTheme || canMaint, 'flex');
    show('modMaintBlock', canMaint);

    show('secDailyContent', canTheme);
    show('secReciters', canReciters);
    show('secModerators', isOwner);
    show('secLogs', isOwner);
    show('adminCommentsBtn', canComments, 'inline-flex');

    const actionBtns = document.getElementById('adminActionButtons');
    if (actionBtns) {
        actionBtns.style.display = (canSaveAnything || canComments) ? 'grid' : 'none';
        actionBtns.style.gridTemplateColumns = (canSaveAnything && canComments) ? '1fr 1fr' : '1fr';
    }
    show('saveAdminSettingsBtn', canSaveAnything, 'block');
    renderLockedPagesChips();
    renderAdminDailyContent();
    document.querySelectorAll('#adminDrawer .admin-accordion-group').forEach(syncAccordionLabel);
    if (isOwner) {
        loadModeratorsList();
        refreshActivityLogFromServer();
    }
    updateAdminStatsUI();
}

async function loginModeratorByCode() {
    const codeEl = document.getElementById('modCodeInput');
    const passEl = document.getElementById('modPasswordInput');
    const modCode = (codeEl?.value || '').trim();
    const password = (passEl?.value || '').trim();
    if (!modCode || !password) { showAppNotice('أدخل المُعرّف وكلمة المرور'); return; }
    if (!supabaseClient) { showAppNotice('تعذر الاتصال بقاعدة البيانات'); return; }

    const { data, error } = await supabaseClient.rpc('moderator_login', {
        p_mod_code: modCode,
        p_password: password
    });
    if (error || !data?.ok) {
        activeModSession = null;
        applyModeratorDrawerPermissions();
        showAppNotice(data?.error || error?.message || 'المُعرّف أو كلمة المرور غير صحيحة');
        return;
    }

    activeModSession = {
        mod_code: data.mod_code,
        password,
        role_key: data.role_key,
        role_label: data.role_label,
        allowed_sections: Array.isArray(data.allowed_sections) ? data.allowed_sections : [],
        status: data.status || 'active',
        penalty_reason: data.penalty_reason || '',
        penalty_until: data.penalty_until || ''
    };

    if (passEl) passEl.value = '';
    applyModeratorDrawerPermissions();
    refreshPageLockViews();
    await loadPublicComments();
    if (activeModSession.status !== 'active') {
        showAppNotice(`تنبيه: حسابك حالياً تحت عقوبة (${getPenaltyStatusLabel(activeModSession.status).text}) — المدة: ${activeModSession.penalty_until || 'محددة'}`);
    } else {
        showAppNotice(`تم التحقق بنجاح (${activeModSession.role_label || activeModSession.role_key})`);
    }
}

function logoutModeratorSession() {
    activeModSession = null;
    previewVisitorLock = false;
    moderatorsServerList = [];
    disableAdminMode(true);
    applyModeratorDrawerPermissions();
    refreshPageLockViews();
    showAppNotice('تم غلق الجلسة');
}

function sanitizeBaseUrl(rawUrl) {
    let u = String(rawUrl || '').trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    u = u.replace(/\/\d{3}\.mp3$/i, '/');
    if (!u.endsWith('/')) u += '/';
    return u;
}

function normalizeRecitersArray(raw) {
    let arr = raw;
    if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch (_) { arr = []; } }
    if (!Array.isArray(arr)) return [];
    return arr.map(item => {
        if (!item || typeof item !== 'object') return null;
        const name = String(item.name || item.reciter_name || item.title || '').trim();
        const baseUrl = sanitizeBaseUrl(String(item.baseUrl || item.base_url || item.url || '').trim());
        if (!name || !baseUrl || !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(baseUrl)) return null;
        if (defaultRecitersList.some(r => r.name.trim() === name)) return null;
        return { name, baseUrl, ayahEdition: item.ayahEdition || null, isCustom: true };
    }).filter(Boolean);
}

function updateRecitersEverywhere(customArr) {
    stagedCustomReciters = normalizeRecitersArray(customArr);
    const merged = [...defaultRecitersList];
    stagedCustomReciters.forEach(c => {
        const existingIdx = merged.findIndex(m => m.name.trim() === c.name.trim());
        if (existingIdx >= 0) merged[existingIdx] = { ...merged[existingIdx], ...c };
        else merged.push(c);
    });
    recitersList = merged;
    if (savedReciterName) {
        const idxByName = recitersList.findIndex(r => r.name.trim() === savedReciterName.trim());
        if (idxByName >= 0) currentReciterIndex = idxByName;
    }
    if (currentReciterIndex < 0 || currentReciterIndex >= recitersList.length) currentReciterIndex = 0;
    renderStagedRecitersPreview();
    updateAdminStatsUI();
    syncPlayerLabels();
    refreshOfflineCacheButtons();
}

function renderStagedRecitersPreview() {
    const el = document.getElementById('customRecitersPreview');
    if (!el) return;
    if (!stagedCustomReciters.length) {
        el.innerHTML = '<span style="color:var(--text-muted);">لا يوجد شيوخ مضافون حالياً.</span>';
        return;
    }
    el.innerHTML = '<div style="margin-bottom:4px;font-weight:400;">الشيوخ المضافون:</div>' + stagedCustomReciters
        .map((r, i) => `
            <span style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--gold);padding:4px 10px;border-radius:10px;margin:2px;font-weight:400;">
                <span>${escapeHtml(r.name)}</span>
                <button type="button" style="border:none;background:none;color:var(--primary);cursor:pointer;font-size:0.78rem;font-weight:400;" onclick="editStagedReciter(${i})">تعديل</button>
                <button type="button" style="border:none;background:none;color:#c0392b;cursor:pointer;font-size:1rem;font-weight:400;line-height:1;" onclick="deleteStagedReciter(${i})">×</button>
            </span>
        `).join('');
}

window.editStagedReciter = function (index) {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    const r = stagedCustomReciters[index];
    if (!r) return;
    editingReciterIndex = index;
    document.getElementById('newReciterNameInput').value = r.name;
    document.getElementById('newReciterUrlInput').value = r.baseUrl;
    document.getElementById('saveReciterFormBtn').textContent = 'تحديث بيانات الشيخ';
    document.getElementById('cancelEditReciterBtn').style.display = 'inline-flex';
};

window.cancelEditReciter = function () {
    editingReciterIndex = -1;
    document.getElementById('newReciterNameInput').value = '';
    document.getElementById('newReciterUrlInput').value = '';
    document.getElementById('saveReciterFormBtn').textContent = 'إضافة للقائمة';
    document.getElementById('cancelEditReciterBtn').style.display = 'none';
};

window.stageCustomReciter = function () {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    const nameEl = document.getElementById('newReciterNameInput');
    const urlEl = document.getElementById('newReciterUrlInput');
    const name = (nameEl?.value || '').trim();
    const baseUrl = sanitizeBaseUrl(urlEl?.value || '');
    if (!name || !/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(baseUrl)) {
        showAppNotice('أدخل اسماً ورابطاً صحيحاً يبدأ بـ https');
        return;
    }
    const nextList = [...stagedCustomReciters];
    if (editingReciterIndex >= 0 && nextList[editingReciterIndex]) {
        nextList[editingReciterIndex] = { name, baseUrl, ayahEdition: null, isCustom: true };
        cancelEditReciter();
        updateRecitersEverywhere(nextList);
        showAppNotice(`تم تحديث "${name}" — اضغط «حفظ للجميع» لاعتماده`);
        return;
    }
    if (defaultRecitersList.some(r => r.name.trim() === name)) { showAppNotice('هذا الشيخ موجود أصلاً'); return; }
    const filtered = nextList.filter(x => x.name.trim() !== name);
    filtered.push({ name, baseUrl, ayahEdition: null, isCustom: true });
    updateRecitersEverywhere(filtered);
    nameEl.value = '';
    urlEl.value = '';
    showAppNotice(`تمت إضافة "${name}" — اضغط «حفظ للجميع» لاعتماده للعامة`);
};

window.deleteStagedReciter = function (index) {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    const removed = stagedCustomReciters[index];
    updateRecitersEverywhere(stagedCustomReciters.filter((_, i) => i !== index));
    showAppNotice(`تم حذف "${removed?.name || ''}" — اضغط «حفظ للجميع»`);
};

window.resetCustomReciters = function () {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    cancelEditReciter();
    updateRecitersEverywhere([]);
    showAppNotice('تمت استعادة القائمة الافتراضية — اضغط «حفظ للجميع»');
};

function openAppSelectModal({ title, items, selectedValue, searchable, onSelect }) {
    isClosingSelect = false;
    currentPickerItems = items;
    currentPickerOnSelect = onSelect;
    window._currentPickerSelectedVal = String(selectedValue);
    document.getElementById('appSelectTitle').textContent = title;
    const searchWrap = document.getElementById('appSelectSearchWrap');
    const searchInput = document.getElementById('appSelectSearchInput');
    searchWrap.style.display = searchable ? 'block' : 'none';
    if (searchable && searchInput) { searchInput.value = ''; setTimeout(() => searchInput.focus(), 60); }
    renderAppSelectOptions(items, selectedValue);
    const modal = document.getElementById('appSelectModal');
    modal.classList.remove('closing');
    modal.classList.add('open');
}

function renderAppSelectOptions(items, selectedValue) {
    const list = document.getElementById('appSelectList');
    list.innerHTML = '';
    if (!items.length) { list.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.86rem;">لا توجد عناصر مطابقة</div>'; return; }
    items.forEach((item) => {
        const isSelected = String(item.value) === String(selectedValue);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `app-dropdown-option ${isSelected ? 'active' : ''}`;
        btn.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="app-option-check">${isSelected ? '✓' : ''}</span>`;
        btn.addEventListener('click', () => {
            if (isClosingSelect) return;
            isClosingSelect = true;
            const callback = currentPickerOnSelect;
            setTimeout(() => { closeAppSelectModal(); if (typeof callback === 'function') callback(item.value); }, 120);
        });
        list.appendChild(btn);
    });
}

function filterAppSelectOptions(query) {
    const q = norm(String(query || '').trim());
    renderAppSelectOptions(!q ? currentPickerItems : currentPickerItems.filter(i => norm(i.label).includes(q) || norm(i.searchMeta || '').includes(q)), window._currentPickerSelectedVal ?? '');
}

function closeAppSelectModal() {
    const modal = document.getElementById('appSelectModal');
    if (!modal.classList.contains('open')) return;
    modal.classList.add('closing');
    setTimeout(() => { modal.classList.remove('open'); modal.classList.remove('closing'); isClosingSelect = false; }, 190);
}

function openSurahPicker(context) {
    if (context === 'reader' && isPageLockedForVisitor('reader')) { showAppNotice('صفحة المصحف مغلقة ولا يمكن فتحها حالياً'); return; }
    if (context === 'listen' && isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة ولا يمكن فتحها حالياً'); return; }
    const sourceSurahs = context === 'listen' ? getFilteredSurahs() : surahsList;
    openAppSelectModal({
        title: (context === 'listen' && showDownloadedOnly) ? 'السور المحمّلة' : 'اختر السورة',
        searchable: true,
        selectedValue: currentSurahId,
        items: sourceSurahs.map(s => ({ value: s.id, label: `${s.id}. سورة ${s.name} (${s.verses} آية)`, searchMeta: `${s.en} ${s.type}` })),
        onSelect: (val) => {
            const id = Number(val);
            if (context === 'reader') { loadReaderSurah(id); selectAndPlaySurah(id, false); }
            else selectAndPlaySurah(id, true);
        }
    });
}

function openReciterPicker(context) {
    if (context === 'reader' && isPageLockedForVisitor('reader')) { showAppNotice('صفحة المصحف مغلقة ولا يمكن فتحها حالياً'); return; }
    if (context === 'listen' && isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة ولا يمكن فتحها حالياً'); return; }
    const sourceReciters = context === 'listen' ? getFilteredReciters() : recitersList;
    openAppSelectModal({
        title: (context === 'listen' && showDownloadedOnly) ? 'الشيوخ المحمّلون' : 'اختر القارئ',
        searchable: false,
        selectedValue: currentReciterIndex,
        items: sourceReciters.map((r) => {
            const realIdx = recitersList.findIndex(item => item.name === r.name);
            return { value: realIdx >= 0 ? realIdx : 0, label: r.name };
        }),
        onSelect: (val) => changeReciter(Number(val), context === 'listen')
    });
}

function openModePicker() {
    openAppSelectModal({
        title: 'الوضع العام للجميع',
        searchable: false,
        selectedValue: adminGlobalMode,
        items: [{ value: 'light', label: 'نهاري' }, { value: 'dark', label: 'ليلي' }],
        onSelect: (val) => {
            adminGlobalMode = val;
            document.getElementById('adminModeLabel').textContent = val === 'dark' ? 'ليلي' : 'نهاري';
            setThemeMode(val);
        }
    });
}

function openAppColorModal() {
    document.getElementById('appHexInput').value = adminGlobalColor;
    highlightSwatch(adminGlobalColor);
    document.getElementById('appColorModal').classList.add('open');
}
function closeAppColorModal() { document.getElementById('appColorModal').classList.remove('open'); }
function highlightSwatch(hex) {
    document.querySelectorAll('#appColorSwatches .app-swatch-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.getAttribute('data-hex')?.toLowerCase() === String(hex).toLowerCase());
    });
}
function pickSwatchColor(val) {
    const cleaned = String(val || '').trim();
    if (!/^#[0-9A-Fa-f]{6}$/.test(cleaned)) return;
    adminGlobalColor = cleaned;
    document.documentElement.style.setProperty('--primary-custom', cleaned);
    document.getElementById('adminColorDot').style.background = cleaned;
    document.getElementById('adminColorHexLabel').textContent = cleaned.toUpperCase();
    highlightSwatch(cleaned);
}

function setThemeMode(mode) { const s = mode === 'dark' ? 'dark' : 'light'; document.body.setAttribute('data-theme', s); localStorage.setItem('nour_theme_v2', s); }
function toggleTheme() { setThemeMode(document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }
function setArabicFontSize(px) { currentArabicSize = Math.min(36, Math.max(18, Number(px) || 24)); document.documentElement.style.setProperty('--arabic-font-size', currentArabicSize + 'px'); const r = document.getElementById('fontSizeReadout'); if (r) r.textContent = currentArabicSize + 'px'; }
function adjustArabicFontStep(delta) { setArabicFontSize(delta === 0 ? 24 : currentArabicSize + delta); }
function updateTranslationVisibility() { const c = document.getElementById('toggleTransCheck')?.checked ?? true; document.querySelectorAll('.ayah-en').forEach(el => el.style.display = c ? 'block' : 'none'); }

function openUpdateIntro() {
    const overlay = document.getElementById('updateIntroOverlay');
    document.getElementById('introVersionText').textContent = currentUpdateLabel || 'التحديث الجديد';
    document.getElementById('introStep0').classList.add('active');
    document.getElementById('introStep1').classList.remove('active');
    overlay.style.display = 'flex';
    requestAnimationFrame(() => overlay.classList.add('show'));
    setTimeout(() => { document.getElementById('introStep0').classList.remove('active'); document.getElementById('introStep1').classList.add('active'); }, 1400);
    setTimeout(closeUpdateIntro, 3100);
}
function closeUpdateIntro() { const o = document.getElementById('updateIntroOverlay'); if (!o) return; o.classList.remove('show'); setTimeout(() => o.style.display = 'none', 300); }

function switchTab(tabName) {
    const pageNames = { reader: 'المصحف', listen: 'الاستماع', rating: 'التقييم' };
    if (isPageLockedForVisitor(tabName)) {
        showAppNotice(`عذراً، صفحة ${pageNames[tabName] || tabName} مغلقة حالياً ولا يمكن فتحها.`);
        refreshPageLockViews();
        return;
    }
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
    const map = { home: 'pageHome', reader: 'pageReader', listen: 'pageListen', rating: 'pageRating', settings: 'pageSettings' };
    document.getElementById(map[tabName] || 'pageHome').classList.add('active-page');
    document.querySelectorAll('.sidebar-nav-btn, .mobile-nav-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName));
    refreshPageLockViews();
    if (tabName === 'reader') loadReaderSurah(currentSurahId);
    if (tabName === 'listen') initListenStudio();
    if (tabName === 'rating') { renderRatingUI(); loadPublicComments(); }
}

function handleHomeSearch(val, goReader) {
    const q = String(val || '').trim();
    if (!q) return;
    if (isPageLockedForVisitor('reader')) {
        if (goReader) showAppNotice('صفحة المصحف مغلقة حالياً ولا يمكن فتحها.');
        return;
    }
    const found = surahsList.find(s => norm(s.name).includes(norm(q)) || norm(s.en).includes(norm(q)) || String(s.id) === q);
    if (goReader && found) { currentSurahId = found.id; switchTab('reader'); }
    else if (goReader) switchTab('reader');
}

function rotateDhikr() {
    const el = document.getElementById('dhikrText');
    if (!el || !adhkarPool.length) return;
    el.style.opacity = 0;
    setTimeout(() => { dhikrIdx = (dhikrIdx + 1) % adhkarPool.length; el.textContent = adhkarPool[dhikrIdx]; el.style.opacity = 1; }, 250);
}
function copyCurrentDhikr() { navigator.clipboard?.writeText(document.getElementById('dhikrText')?.textContent || '').then(() => showAppNotice('تم نسخ الذكر')).catch(() => {}); }
function cycleDailyVerse() { if (!versesPool.length) return; verseIdx = (verseIdx + 1) % versesPool.length; renderDailyWidgets(); }

function syncPlayerLabels() {
    const surah = surahsList.find(s => s.id === Number(currentSurahId)) || surahsList[0];
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    const surahLabelText = `${surah.id}. سورة ${surah.name} (${surah.verses} آية)`;
    document.getElementById('playerSurahTitle').textContent = `سورة ${surah.name}`;
    document.getElementById('playerReciterTitle').textContent = `الشيخ: ${reciter.name}`;
    document.getElementById('readerSurahLabel').textContent = surahLabelText;
    document.getElementById('readerReciterLabel').textContent = reciter.name;
    const lSurah = document.getElementById('listenSurahLabel'); if (lSurah) lSurah.textContent = surahLabelText;
    const lReciter = document.getElementById('listenReciterLabel'); if (lReciter) lReciter.textContent = reciter.name;
    const rSheikh = document.getElementById('recorderSheikhName'); if (rSheikh) rSheikh.textContent = `الشيخ: ${reciter.name}`;
    const rSurah = document.getElementById('recorderSurahName'); if (rSurah) rSurah.textContent = `سورة ${surah.name}`;
    const visibleSurahs = getFilteredSurahs();
    const visibleReciters = getFilteredReciters();
    const pTitle = document.getElementById('listenSurahsPanelTitle');
    if (pTitle) pTitle.textContent = showDownloadedOnly ? `السور المحمّلة (${visibleSurahs.length})` : `السور (${visibleSurahs.length})`;
    const badge = document.getElementById('listenRecitersCountBadge');
    if (badge) badge.textContent = String(visibleReciters.length);
    renderListenRecitersStrip();
    renderListenSurahsList(document.getElementById('listenSurahFilterInput')?.value || '');
    refreshOfflineCacheButtons();
    updateHomeDownloadedLabel();
}

function renderListenRecitersStrip() {
    const strip = document.getElementById('listenRecitersStrip');
    if (!strip) return;
    const visibleReciters = getFilteredReciters();
    strip.innerHTML = visibleReciters.length ? '' : '<div style="font-size:0.82rem;color:var(--text-muted);">لا يوجد شيوخ محمّلون حالياً.</div>';
    visibleReciters.forEach((r) => {
        const realIdx = recitersList.findIndex(item => item.name === r.name);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `reciter-chip-btn ${realIdx === currentReciterIndex ? 'active' : ''}`;
        btn.textContent = r.name;
        btn.addEventListener('click', () => changeReciter(realIdx, true));
        strip.appendChild(btn);
    });
}

function renderListenSurahsList(filterText = '') {
    const list = document.getElementById('listenSurahsMiniList');
    if (!list) return;
    const q = norm(String(filterText || '').trim());
    const items = !q ? getFilteredSurahs() : getFilteredSurahs().filter(s => norm(s.name).includes(q) || norm(s.en).includes(q) || String(s.id) === q);
    list.innerHTML = items.length ? '' : '<div style="padding:12px;text-align:center;font-size:0.82rem;color:var(--text-muted);">لا توجد سور محمّلة مطابقة.</div>';
    items.forEach(s => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `listen-surah-mini-item ${s.id === Number(currentSurahId) ? 'active' : ''}`;
        btn.innerHTML = `<span>${s.id}. سورة ${escapeHtml(s.name)}</span><span style="font-size:0.75rem;color:var(--text-muted);">${s.verses} آية</span>`;
        btn.addEventListener('click', () => selectAndPlaySurah(s.id, true));
        list.appendChild(btn);
    });
}

function initListenStudio() {
    if (isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة حالياً ولا يمكن فتحها.'); return; }
    syncDownloadedFilterButtons();
    syncPlayerLabels();
}
function stopAyahAudio() { activeAyahNum = null; ayahAudioEl.pause(); ayahAudioEl.currentTime = 0; document.querySelectorAll('.ayah-card').forEach(c => c.classList.remove('playing-ayah')); document.querySelectorAll('.ayah-play-btn').forEach(b => b.textContent = 'استماع'); }

async function resolvePlayableSurahUrl(surahId, reciterObj) {
    const remoteUrl = getSurahAudioUrl(surahId, reciterObj);
    if ('caches' in window && isSurahCachedOffline(surahId, reciterObj?.name)) {
        try {
            const cache = await caches.open(OFFLINE_AUDIO_CACHE);
            const cachedResp = await cache.match(remoteUrl);
            if (cachedResp) return URL.createObjectURL(await cachedResp.blob());
        } catch (_) {}
    }
    return remoteUrl;
}

async function selectAndPlaySurah(surahId, autoPlay = true) {
    if (isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة حالياً ولا يمكن تشغيل التلاوة.'); return; }
    stopAyahAudio();
    currentSurahId = Number(surahId);
    const surah = surahsList.find(s => s.id === currentSurahId) || surahsList[0];
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    syncPlayerLabels();
    audioEl.src = await resolvePlayableSurahUrl(surah.id, reciter);
    if (autoPlay) audioEl.play().then(() => setPlayIcon(true)).catch(() => setPlayIcon(false));
}

function changeReciter(idx, autoPlay = true) {
    if (isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة حالياً.'); return; }
    currentReciterIndex = Number(idx) || 0;
    savedReciterName = recitersList[currentReciterIndex]?.name || '';
    localStorage.setItem('nour_reciter_idx', String(currentReciterIndex));
    if (savedReciterName) localStorage.setItem('nour_reciter_name', savedReciterName);
    if (autoPlay || !audioEl.paused || audioEl.src) selectAndPlaySurah(currentSurahId, true);
    else syncPlayerLabels();
}

function togglePlayPause() {
    if (isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة حالياً ولا يمكن تشغيل التلاوة.'); return; }
    if (!audioEl.src) { selectAndPlaySurah(currentSurahId, true); return; }
    if (audioEl.paused) { stopAyahAudio(); audioEl.play().then(() => setPlayIcon(true)).catch(() => setPlayIcon(false)); }
    else { audioEl.pause(); setPlayIcon(false); }
}
function setPlayIcon(playing) {
    const path = playing ? '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>' : '<path d="M8 5v14l11-7z"/>';
    const s1 = document.getElementById('playIconSvg'); if (s1) s1.innerHTML = path;
    const s2 = document.getElementById('recorderPlayIconSvg'); if (s2) s2.innerHTML = path;
}
function playAdjacentSurah(step) {
    if (isPageLockedForVisitor('listen')) { showAppNotice('صفحة الاستماع مغلقة حالياً.'); return; }
    const list = getFilteredSurahs().length ? getFilteredSurahs() : surahsList;
    const idx = Math.max(0, list.findIndex(s => s.id === Number(currentSurahId)));
    selectAndPlaySurah(list[(idx + step + list.length) % list.length].id, true);
}
function seekToPercent(val) { if (audioEl.duration) audioEl.currentTime = (Number(val) / 100) * audioEl.duration; }
function toggleMuteAudio() { audioEl.muted = !audioEl.muted; showAppNotice(audioEl.muted ? 'تم كتم الصوت' : 'تم تشغيل الصوت'); }
function formatSec(sec) { if (!sec || isNaN(sec)) return '0:00'; return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`; }

audioEl.addEventListener('timeupdate', () => {
    if (audioEl.duration) {
        document.getElementById('playerSeekBar').value = (audioEl.currentTime / audioEl.duration) * 100;
        document.getElementById('playerCurrentTime').textContent = formatSec(audioEl.currentTime);
        document.getElementById('playerTotalTime').textContent = formatSec(audioEl.duration);
    }
});
audioEl.addEventListener('ended', () => { setPlayIcon(false); playAdjacentSurah(1); });

async function loadReaderSurah(surahId) {
    if (isPageLockedForVisitor('reader')) { showAppNotice('صفحة المصحف مغلقة حالياً ولا يمكن فتحها.'); return; }
    currentSurahId = Number(surahId);
    const surah = surahsList.find(s => s.id === currentSurahId) || surahsList[0];
    stopAyahAudio(); syncPlayerLabels();
    document.getElementById('readerSurahHeading').textContent = `سورة ${surah.name}`;
    document.getElementById('readerSurahMeta').textContent = `${surah.verses} آيات • ${surah.type}`;
    const listEl = document.getElementById('ayahsList');
    listEl.innerHTML = '<div class="card-box">جاري تحميل الآيات...</div>';
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.id}/editions/quran-simple,en.sahih`);
        const json = await res.json();
        const arAyahs = json.data[0].ayahs;
        const enAyahs = json.data[1].ayahs;
        currentReaderAyahs = arAyahs;
        listEl.innerHTML = arAyahs.map((a, i) => `
            <div class="ayah-card" id="ayah-card-${a.numberInSurah}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span style="font-weight:700;color:var(--primary);">الآية ${a.numberInSurah}</span>
                    <button type="button" class="action-pill-btn ayah-play-btn" id="ayah-play-btn-${a.numberInSurah}" onclick="toggleAyahAudio(${a.numberInSurah})">استماع</button>
                </div>
                <div class="ayah-ar">${escapeHtml(a.text)}</div>
                <div class="ayah-en">${escapeHtml(enAyahs[i]?.text || '')}</div>
            </div>
        `).join('');
        updateTranslationVisibility();
    } catch (_) { listEl.innerHTML = '<div class="card-box">تعذر تحميل الآيات حالياً.</div>'; }
}

function toggleAyahAudio(ayahNumInSurah) {
    if (isPageLockedForVisitor('reader')) { showAppNotice('صفحة المصحف مغلقة حالياً.'); return; }
    if (activeAyahNum === ayahNumInSurah && !ayahAudioEl.paused) { stopAyahAudio(); return; }
    const reciter = recitersList[currentReciterIndex] || recitersList[0];
    if (!reciter.ayahEdition) { showAppNotice(`القارئ (${reciter.name}) يدعم تشغيل السورة كاملة عبر الشريط السفلي`); return; }
    const ayahObj = currentReaderAyahs.find(x => Number(x.numberInSurah) === Number(ayahNumInSurah));
    if (!ayahObj) return;
    audioEl.pause(); setPlayIcon(false); stopAyahAudio();
    activeAyahNum = Number(ayahNumInSurah);
    document.getElementById(`ayah-card-${activeAyahNum}`)?.classList.add('playing-ayah');
    const btn = document.getElementById(`ayah-play-btn-${activeAyahNum}`); if (btn) btn.textContent = 'إيقاف';
    ayahAudioEl.src = `https://cdn.islamic.network/quran/audio/128/${reciter.ayahEdition}/${ayahObj.number}.mp3`;
    ayahAudioEl.play().catch(() => { stopAyahAudio(); showAppNotice('تعذر تشغيل صوت الآية حالياً'); });
}
ayahAudioEl.addEventListener('ended', stopAyahAudio);
ayahAudioEl.addEventListener('error', stopAyahAudio);

function searchAyahs(query) {
    const q = norm(String(query || '').trim());
    let count = 0;
    document.querySelectorAll('#ayahsList .ayah-card').forEach(card => {
        const match = !q || norm(card.querySelector('.ayah-ar')?.textContent || '').includes(q) || norm(card.querySelector('.ayah-en')?.textContent || '').includes(q);
        card.style.display = match ? '' : 'none';
        if (match && q) count++;
    });
    const counter = document.getElementById('searchResultCount');
    if (counter) counter.textContent = q ? `عدد الآيات المطابقة: ${count}` : '';
}

function setRating(stars) { selectedRating = stars; localStorage.setItem('user_rating_6', String(stars)); renderRatingUI(); }
function renderRatingUI() {
    document.querySelectorAll('#starsContainer .star-btn').forEach(btn => btn.classList.toggle('active', Number(btn.getAttribute('data-star')) <= selectedRating));
    document.getElementById('currentRatingSummary').textContent = selectedRating ? `${selectedRating} من 6 نجوم` : 'لم يتم التقييم بعد';
    document.getElementById('ratingTextLabel').textContent = selectedRating ? `تقييمك المختار: ${selectedRating} / 6` : 'اختر تقييمك من 1 إلى 6';
}

async function addComment() {
    if (isPageLockedForVisitor('rating')) { showAppNotice('صفحة التقييم مغلقة حالياً ولا يمكن إرسال تعليق.'); return; }
    const input = document.getElementById('commentInput');
    const text = (input?.value || '').trim();
    if (!text) { showAppNotice('اكتب تعليقك قبل الإرسال'); return; }
    if (!supabaseClient) { showAppNotice('تعذر الاتصال بقاعدة البيانات'); return; }
    const dateLabel = new Date().toLocaleString('ar-EG-u-ca-gregory', { dateStyle: 'short', timeStyle: 'short' });
    const { error } = await supabaseClient.from(COMMENTS_TABLE).insert([{ rating: selectedRating || null, comment_text: text, created_label: dateLabel }]);
    if (error) { showAppNotice('تعذر الإرسال: ' + (error.message || 'خطأ')); return; }
    input.value = '';
    await loadPublicComments();
    showAppNotice('تم إرسال التعليق بنجاح');
}

function canManageCommentsUI() {
    if (!activeModSession) return false;
    if (activeModSession.role_key === 'owner') return true;
    if (['freeze_perms', 'restrict_publish', 'demote', 'dismissed', 'suspend'].includes(activeModSession.status)) return false;
    const allowed = Array.isArray(activeModSession.allowed_sections) ? activeModSession.allowed_sections : [];
    return allowed.includes('comments');
}

async function togglePinComment(commentId, currentPinned) {
    if (!canManageCommentsUI() || !supabaseClient) { showAppNotice('لا تملك صلاحية تعديل التعليقات حالياً'); return; }
    const { data, error } = await supabaseClient.rpc('set_comment_pin_mod', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password,
        p_comment_id: String(commentId),
        p_is_pinned: !Boolean(currentPinned)
    });
    if (error || !data?.ok) { showAppNotice(data?.error || error?.message || 'تعذر تحديث التثبيت'); return; }
    await loadPublicComments();
    showAppNotice(!currentPinned ? 'تم تثبيت التعليق للجميع' : 'تم إلغاء تثبيت التعليق');
}

async function replyToCommentAdmin(commentId, currentReply = '') {
    if (!canManageCommentsUI() || !supabaseClient) { showAppNotice('لا تملك صلاحية الرد على التعليقات حالياً'); return; }
    const reply = await openAppPromptModal({
        title: 'رد الإدارة على التعليق',
        description: 'اترك الحقل فارغاً لحذف الرد الحالي.',
        confirmText: 'حفظ الرد',
        fields: [
            { label: 'نص الرد', value: currentReply ?? '', placeholder: 'اكتب رد الإدارة...' }
        ]
    });
    if (reply === null) return;
    const { data, error } = await supabaseClient.rpc('reply_comment_mod', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password,
        p_comment_id: String(commentId),
        p_reply: String(reply || '').trim()
    });
    if (error || !data?.ok) { showAppNotice(data?.error || error?.message || 'تعذر حفظ الرد'); return; }
    await loadPublicComments();
    showAppNotice('تم حفظ رد الإدارة ونشره');
}

async function loadPublicComments() {
    const listEl = document.getElementById('commentsList');
    const countEl = document.getElementById('commentsCountBadge');
    if (!supabaseClient || !listEl) return;
    const { data, error } = await supabaseClient.from(COMMENTS_TABLE).select('*').order('created_at', { ascending: false });
    if (error) { listEl.textContent = 'تعذر تحميل التعليقات'; return; }
    let rows = data || [];
    updateAdminStatsUI(rows);
    if (countEl) countEl.textContent = String(rows.length);
    if (!rows.length) { listEl.textContent = 'لا توجد تعليقات بعد.'; return; }

    rows = [...rows].sort((a, b) => Number(Boolean(b.is_pinned)) - Number(Boolean(a.is_pinned)));

    listEl.innerHTML = rows.map(c => {
        const isPinned = Boolean(c.is_pinned);
        const replyText = String(c.admin_reply || '').trim();
        const actions = canManageCommentsUI()
            ? `<div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button type="button" class="action-pill-btn secondary" onclick="togglePinComment('${escapeHtml(c.id)}', ${isPinned})">${isPinned ? 'إلغاء التثبيت' : 'تثبيت'}</button>
                <button type="button" class="action-pill-btn secondary" data-reply="${escapeHtml(replyText)}" onclick="replyToCommentAdmin('${escapeHtml(c.id)}', this.dataset.reply)">رد</button>
                <button type="button" class="action-pill-btn secondary" onclick="deleteCommentAdmin('${escapeHtml(c.id)}')">حذف</button>
               </div>`
            : '';
        const replyBox = replyText
            ? `<div class="admin-reply-box"><strong style="color:var(--primary);">رد الإدارة:</strong> ${escapeHtml(replyText)}</div>`
            : '';
        return `
            <div class="comment-item ${isPinned ? 'pinned' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:var(--text-muted);margin-bottom:6px;gap:8px;flex-wrap:wrap;">
                    <span>${isPinned ? '📌 مثبت • ' : ''}${c.rating ? `★ ${escapeHtml(c.rating)}/6` : 'بدون تقييم'} • ${escapeHtml(c.created_label || '')}</span>
                    ${actions}
                </div>
                <div style="font-size:0.92rem;line-height:1.65;">${escapeHtml(c.comment_text)}</div>
                ${replyBox}
            </div>
        `;
    }).join('');
}

async function toggleAdminDrawer(show) {
    const panel = document.getElementById('adminDrawer');
    const backdrop = document.getElementById('adminBackdrop');
    if (!panel || !backdrop) return;
    if (show) {
        applyModeratorDrawerPermissions();
        renderStagedRecitersPreview();
        backdrop.style.display = 'block';
        setTimeout(() => { backdrop.style.opacity = '1'; panel.classList.add('show'); }, 10);
    } else {
        panel.classList.remove('show');
        backdrop.style.opacity = '0';
        setTimeout(() => backdrop.style.display = 'none', 260);
    }
}

function applyMaintenanceUI(active, msg, endsAt, updLabel, rawLockedPages, persist = true) {
    if (active && endsAt) {
        introShownForCurrentMaintCycle = false;
    }
    isMaintenanceActive = Boolean(active);
    if (msg && String(msg).trim()) maintenanceMessageText = String(msg).trim();
    currentMaintenanceEndsAt = endsAt || null;
    if (updLabel && String(updLabel).trim()) currentUpdateLabel = String(updLabel).trim();
    if (rawLockedPages !== undefined) lockedPages = normalizeLockedPages(rawLockedPages);
    document.getElementById('maintenancePillText').textContent = maintenanceMessageText;
    document.getElementById('maintenanceUpdateBadge').textContent = currentUpdateLabel ? `• ${currentUpdateLabel}` : '';
    document.getElementById('maintenancePillBar').classList.toggle('active', isMaintenanceActive);
    const mToggle = document.getElementById('adminMaintenanceToggle'); if (mToggle) mToggle.checked = isMaintenanceActive;
    const mMsg = document.getElementById('adminMaintenanceMsg'); if (mMsg && document.activeElement !== mMsg) mMsg.value = msg || '';
    const mUpd = document.getElementById('adminUpdateLabel'); if (mUpd && document.activeElement !== mUpd) mUpd.value = currentUpdateLabel;
    const mMins = document.getElementById('adminMaintenanceMins'); if (mMins && document.activeElement !== mMins) mMins.value = endsAt ? Math.max(0, Math.ceil((new Date(endsAt) - Date.now()) / 60000)) : 0;
    if (persist) persistMaintenanceLocalSnapshot();
    renderLockedPagesChips(); refreshPageLockViews(); updateMaintenanceEta();
}

function updateMaintenanceEta() {
    const timerEl = document.getElementById('maintenanceTimerBadge');
    if (!timerEl) return;
    if (!isMaintenanceActive || !currentMaintenanceEndsAt) {
        timerEl.textContent = '';
        refreshPageLockViews();
        return;
    }
    const diff = new Date(currentMaintenanceEndsAt).getTime() - Date.now();
    if (diff > 0) {
        const t = Math.floor(diff / 1000);
        timerEl.textContent = `${String(Math.floor(t / 3600)).padStart(2, '0')}:${String(Math.floor((t % 3600) / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
        refreshPageLockViews();
    } else {
        timerEl.textContent = '';
        applyMaintenanceUI(false, maintenanceMessageText, null, currentUpdateLabel, []);
        if (!introShownForCurrentMaintCycle) {
            introShownForCurrentMaintCycle = true;
            openUpdateIntro();
        }
    }
}

async function loadGlobalSettings() {
    if (!supabaseClient) return;
    try {
        const { data, error } = await supabaseClient
            .from(SETTINGS_TABLE)
            .select('primary_color, theme_mode, maintenance_mode, maintenance_message, maintenance_ends_at, update_label, custom_reciters, locked_pages, announcement_active, announcement_text, daily_verses, daily_adhkar')
            .eq('id', 1).maybeSingle();
        if (error || !data) return;
        if (data.primary_color) {
            adminGlobalColor = data.primary_color;
            document.documentElement.style.setProperty('--primary-custom', data.primary_color);
            document.getElementById('adminColorDot').style.background = data.primary_color;
            document.getElementById('adminColorHexLabel').textContent = data.primary_color.toUpperCase();
        }
        if (data.theme_mode) {
            adminGlobalMode = data.theme_mode;
            document.getElementById('adminModeLabel').textContent = data.theme_mode === 'dark' ? 'ليلي' : 'نهاري';
            if (localStorage.getItem('nour_admin_mode') !== data.theme_mode) { localStorage.setItem('nour_admin_mode', data.theme_mode); setThemeMode(data.theme_mode); }
        }
        announcementState = {
            active: Boolean(data.announcement_active),
            text: String(data.announcement_text || '')
        };
        versesPool = normalizeDailyVerses(data.daily_verses);
        adhkarPool = normalizeDailyAdhkar(data.daily_adhkar);
        verseIdx = 0;
        dhikrIdx = 0;
        applyAnnouncementBanner();
        renderDailyWidgets();
        renderAdminDailyContent();
        updateRecitersEverywhere(data.custom_reciters ?? []);

        const hasServerMaintCols = ('maintenance_mode' in data) || ('locked_pages' in data);
        if (hasServerMaintCols) {
            applyMaintenanceUI(
                Boolean(data.maintenance_mode),
                data.maintenance_message,
                data.maintenance_ends_at,
                data.update_label,
                data.locked_pages ?? [],
                true
            );
        }
    } catch (_) {}
}

function subscribeMaintenanceRealtime() {
    if (!supabaseClient || maintenanceRealtimeChannel) return;
    maintenanceRealtimeChannel = supabaseClient
        .channel('nour-app-settings-live')
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: SETTINGS_TABLE, filter: 'id=eq.1' },
            async () => {
                await loadGlobalSettings();
                refreshPageLockViews();
            }
        )
        .subscribe();
}

async function saveAdminSettings() {
    if (!activeModSession) { showAppNotice('سجّل الدخول أولاً'); return; }
    if (!supabaseClient) { showAppNotice('تعذر الاتصال بقاعدة البيانات'); return; }
    const maint = Boolean(document.getElementById('adminMaintenanceToggle')?.checked);
    const msg = (document.getElementById('adminMaintenanceMsg')?.value || '').trim();
    const mins = Number(document.getElementById('adminMaintenanceMins')?.value || 0);
    const upd = (document.getElementById('adminUpdateLabel')?.value || '').trim() || currentUpdateLabel || 'التحديث الجديد';
    const annActive = Boolean(document.getElementById('adminAnnouncementToggle')?.checked);
    const annText = (document.getElementById('adminAnnouncementInput')?.value || '').trim();
    const finalLockedPages = maint ? [...lockedPages] : [];

    applyMaintenanceUI(
        maint,
        msg || maintenanceMessageText,
        maint && mins > 0 ? new Date(Date.now() + mins * 60000).toISOString() : null,
        upd,
        finalLockedPages,
        true
    );

    localStorage.setItem('nour_admin_mode', adminGlobalMode);
    setThemeMode(adminGlobalMode);

    const { data, error } = await supabaseClient.rpc('update_app_settings_mod', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password,
        p_color: adminGlobalColor,
        p_mode: adminGlobalMode,
        p_maintenance_mode: maint,
        p_maintenance_message: msg,
        p_maintenance_minutes: maint ? mins : 0,
        p_update_label: upd,
        p_custom_reciters: stagedCustomReciters,
        p_locked_pages: finalLockedPages,
        p_announcement_active: annActive,
        p_announcement_text: annText,
        p_daily_verses: versesPool,
        p_daily_adhkar: adhkarPool
    });
    if (error || !data?.ok) {
        showAppNotice(data?.error || error?.message || 'تعذر حفظ التغييرات في الخادم — تحقق من دالة RPC في Supabase');
        return;
    }
    await loadGlobalSettings();
    if (activeModSession.role_key === 'owner') await refreshActivityLogFromServer();
    toggleAdminDrawer(false);
    showAppNotice('تم حفظ التغييرات ونشرها لجميع الزوار');
}

async function enableAdminCommentsMode() {
    if (!canManageCommentsUI()) { showAppNotice('لا تملك صلاحية إدارة التعليقات حالياً'); return; }
    if (isPageLockedForVisitor('rating')) { showAppNotice('صفحة التقييم مغلقة حالياً ولا يمكن فتحها.'); return; }
    document.getElementById('exitAdminCommentsBtn').style.display = 'inline-block';
    toggleAdminDrawer(false);
    switchTab('rating');
}

function disableAdminMode(silent = false) {
    document.getElementById('exitAdminCommentsBtn').style.display = 'none';
    loadPublicComments();
    if (!silent) showAppNotice('تم الخروج من وضع إدارة التعليقات');
}

async function deleteCommentAdmin(commentId) {
    if (!canManageCommentsUI() || !supabaseClient) { showAppNotice('لا تملك صلاحية حذف التعليقات حالياً'); return; }
    const { data, error } = await supabaseClient.rpc('delete_comment_mod', {
        p_mod_code: activeModSession.mod_code,
        p_password: activeModSession.password,
        p_comment_id: String(commentId)
    });
    if (error || !data?.ok) { showAppNotice(data?.error || error?.message || 'تعذر حذف التعليق'); return; }
    if (data.deleted) {
        await loadPublicComments();
        if (activeModSession.role_key === 'owner') await refreshActivityLogFromServer();
        showAppNotice('تم حذف التعليق بنجاح');
    }
}

const savedThemePref = localStorage.getItem('nour_theme_v2');
if (savedThemePref) setThemeMode(savedThemePref);
applyModeratorDrawerPermissions();
applyAnnouncementBanner();
updateRecitersEverywhere([]);
syncDownloadedFilterButtons();
updateHomeDownloadedLabel();
renderDailyWidgets();
renderAdminDailyContent();
hydrateMaintenanceLocalSnapshot();
refreshPageLockViews();
loadGlobalSettings();
subscribeMaintenanceRealtime();
setInterval(rotateDhikr, 15000);
setInterval(updateMaintenanceEta, 1000);

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}
