:root {
    --primary: var(--primary-custom, #153f34);
    --primary-deep: #0c261f;
    --sidebar-bg: var(--primary-custom, #13382e);
    --sidebar-active: #27584a;
    --gold: #d6b24c;
    --gold-soft: #f5df96;
    --bg-color: #f3efe6;
    --surface: #fbf9f4;
    --card-bg: #ffffff;
    --text-main: #182924;
    --text-muted: #5d6e67;
    --primary-light: #e6efe9;
    --border-color: rgba(20, 58, 49, 0.14);
    --shadow: 0 8px 24px rgba(12, 38, 31, 0.08);
    --arabic-font-size: 24px;
    --trans-font-size: 16px;
}

[data-theme="dark"] {
    --primary: color-mix(in srgb, var(--primary-custom, #24614f) 68%, #ebd07a 32%);
    --primary-deep: #081511;
    --sidebar-bg: #0c1f1a;
    --sidebar-active: #1c3f35;
    --gold: #e2be52;
    --gold-soft: #f8e39d;
    --bg-color: #0d1815;
    --surface: #14231e;
    --card-bg: #182a24;
    --text-main: #f3f0e7;
    --text-muted: #a6b7af;
    --primary-light: #1e352e;
    --border-color: rgba(226, 190, 82, 0.2);
    --shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Tajawal', sans-serif;
    transition: background-color 0.24s ease, color 0.24s ease, border-color 0.24s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;
    -webkit-tap-highlight-color: transparent;
}

body {
    background-color: var(--bg-color);
    color: var(--text-main);
    min-height: 100vh;
    padding-bottom: 92px;
}

.announcement-banner {
    display: none;
    background: linear-gradient(90deg, var(--primary-deep), var(--primary));
    color: #fff;
    border-bottom: 2px solid var(--gold);
    padding: 8px 14px;
    font-size: 0.85rem;
    font-weight: 700;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    position: sticky;
    top: 0;
    z-index: 2300;
}
.announcement-banner.show { display: flex; }
.announcement-close-btn {
    background: rgba(255, 255, 255, 0.16);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 8px;
    padding: 2px 9px;
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 700;
    flex-shrink: 0;
}

.app-toast {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%) translateY(-16px);
    max-width: 92%;
    width: 440px;
    background: var(--card-bg);
    color: var(--text-main);
    border: 1.5px solid var(--gold);
    border-radius: 14px;
    padding: 11px 16px;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
    z-index: 4500;
    font-size: 0.86rem;
    font-weight: 700;
    text-align: center;
    line-height: 1.55;
    opacity: 0;
    pointer-events: none;
}
.app-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

.app-select-trigger {
    width: 100%;
    min-height: 42px;
    padding: 8px 12px;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    background: var(--surface);
    color: var(--text-main);
    font-size: 0.88rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    cursor: pointer;
    text-align: right;
}
.app-select-trigger:hover { border-color: var(--gold); background: var(--primary-light); }
.app-select-arrow { color: var(--primary); font-size: 0.85rem; flex-shrink: 0; }

.app-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(8, 21, 17, 0.56);
    backdrop-filter: blur(4px);
    z-index: 3800;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    opacity: 0;
}
.app-modal-backdrop.open { display: flex; opacity: 1; }
.app-modal-backdrop.closing { opacity: 0; }

.app-dropdown-sheet {
    width: 100%;
    max-width: 440px;
    max-height: 78vh;
    background: var(--card-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 20px;
    box-shadow: 0 22px 52px rgba(0, 0, 0, 0.34);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transform: translateY(18px) scale(0.97);
    opacity: 0;
}
.app-modal-backdrop.open .app-dropdown-sheet { transform: translateY(0) scale(1); opacity: 1; }
.app-modal-backdrop.closing .app-dropdown-sheet { transform: translateY(14px) scale(0.96); opacity: 0; }

.app-dropdown-header {
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: var(--surface);
}
.app-dropdown-title { font-family: 'Amiri', serif; font-size: 1.25rem; font-weight: 700; color: var(--primary); }
.app-dropdown-search-wrap { padding: 10px 14px; border-bottom: 1px solid var(--border-color); background: var(--card-bg); }
.app-dropdown-search {
    width: 100%;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--border-color);
    background: var(--surface);
    color: var(--text-main);
    font-size: 0.86rem;
    outline: none;
}
.app-dropdown-list { overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
.app-dropdown-option {
    width: 100%;
    border: 1px solid transparent;
    background: transparent;
    color: var(--text-main);
    border-radius: 12px;
    padding: 11px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
    text-align: right;
}
.app-dropdown-option:hover { background: var(--primary-light); }
.app-dropdown-option.active { background: var(--primary-light); border-color: var(--gold); color: var(--primary); font-weight: 800; }
.app-option-check {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid var(--border-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 0.74rem;
}
.app-dropdown-option.active .app-option-check { border-color: var(--gold); background: var(--primary); color: #ffffff; }

.app-color-swatches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 16px; }
.app-swatch-btn { height: 44px; border-radius: 12px; border: 2px solid rgba(0, 0, 0, 0.12); cursor: pointer; }
.app-swatch-btn.selected { outline: 2.5px solid var(--gold); outline-offset: 2px; }
.app-custom-hex-row { padding: 0 16px 16px; display: flex; align-items: center; gap: 10px; }

.maintenance-pill-bar {
    display: none;
    max-width: 1080px;
    margin: 10px auto 0;
    padding: 8px 14px;
    border-radius: 12px;
    background: var(--card-bg);
    border: 1px solid var(--gold);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 0.82rem;
}
.maintenance-pill-bar.active { display: flex; }
.maintenance-pill-main { display: flex; align-items: center; gap: 8px; color: var(--text-main); font-weight: 700; }
.maintenance-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
.maintenance-pill-meta { display: inline-flex; align-items: center; gap: 8px; color: var(--text-muted); font-size: 0.78rem; font-weight: 700; direction: ltr; }

.update-intro-overlay {
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at top, var(--primary-light) 0%, var(--bg-color) 75%);
    z-index: 5000;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 24px;
    opacity: 0;
    transition: opacity 0.45s ease;
}
.update-intro-overlay.show { display: flex; opacity: 1; }
.update-intro-card {
    width: 100%;
    max-width: 520px;
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: 26px;
    padding: 36px 24px;
    text-align: center;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
}
.intro-step { display: none; animation: introFadeIn 0.5s ease; }
.intro-step.active { display: block; }
@keyframes introFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.intro-basmala { font-family: 'Amiri', serif; font-size: 2.2rem; font-weight: 700; color: var(--primary); line-height: 1.9; }
.intro-app-heading { font-family: 'Amiri', serif; font-size: 2.1rem; font-weight: 700; color: var(--primary); margin-bottom: 8px; }
.intro-version-badge {
    display: inline-block;
    background: var(--primary-light);
    color: var(--primary);
    border: 1px solid var(--gold);
    border-radius: 999px;
    padding: 6px 16px;
    font-size: 0.92rem;
    font-weight: 700;
}

.app-shell { display: grid; grid-template-columns: minmax(0, 1fr) 235px; min-height: calc(100vh - 78px); }
.main-workspace { min-width: 0; padding: 0 0 24px 0; }
.desktop-sidebar {
    background: linear-gradient(180deg, var(--sidebar-bg) 0%, var(--primary-deep) 100%);
    color: #ffffff;
    padding: 20px 14px 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-right: 1px solid rgba(245, 223, 150, 0.16);
    position: sticky;
    top: 0;
    height: calc(100vh - 78px);
}
.sidebar-top-brand { text-align: center; padding-bottom: 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.12); margin-bottom: 14px; }
.sidebar-logo-ring {
    width: 56px;
    height: 56px;
    margin: 0 auto 8px;
    border-radius: 16px;
    padding: 3px;
    background: linear-gradient(135deg, var(--gold-soft), var(--gold));
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}
.sidebar-logo-ring img { width: 100%; height: 100%; object-fit: cover; border-radius: 13px; display: block; }
.sidebar-brand-title { font-family: 'Amiri', serif; font-size: 1.45rem; font-weight: 700; color: var(--gold-soft); }
.sidebar-brand-sub { font-size: 0.74rem; color: rgba(255, 255, 255, 0.78); margin-top: 2px; }
.sidebar-nav-list { display: flex; flex-direction: column; gap: 5px; }
.sidebar-nav-btn {
    width: 100%;
    background: transparent;
    border: none;
    border-radius: 11px;
    padding: 10px 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    text-align: right;
}
.sidebar-nav-btn svg { width: 18px; height: 18px; fill: currentColor; flex-shrink: 0; }
.sidebar-nav-btn:hover { background: rgba(255, 255, 255, 0.08); color: #ffffff; }
.sidebar-nav-btn.active { background: var(--sidebar-active); color: #ffffff; font-weight: 700; box-shadow: inset 0 0 0 1px rgba(245, 223, 150, 0.25); }
.sidebar-footer-box { text-align: center; padding-top: 12px; border-top: 1px solid rgba(255, 255, 255, 0.12); }
.sidebar-theme-row { display: flex; justify-content: center; gap: 8px; margin-bottom: 10px; }
.sidebar-mini-icon-btn {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.08);
    color: var(--gold-soft);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}
.sidebar-quote { font-family: 'Amiri', serif; font-size: 0.95rem; color: rgba(255, 255, 255, 0.82); line-height: 1.5; }

.hero-banner {
    position: relative;
    min-height: 270px;
    background-image:
        linear-gradient(180deg, rgba(16, 44, 37, 0.42) 0%, rgba(16, 44, 37, 0.58) 65%, rgba(243, 239, 230, 0.94) 100%),
        url("file_00000000e42881f4a38bc4c2f27942a2.png");
    background-size: cover;
    background-position: center;
    padding: 16px 24px 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
[data-theme="dark"] .hero-banner {
    background-image:
        linear-gradient(180deg, rgba(10, 24, 20, 0.58) 0%, rgba(10, 24, 20, 0.72) 68%, var(--bg-color) 100%),
        url("file_00000000e42881f4a38bc4c2f27942a2.png");
}
.hero-top-controls { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.hero-pill-group {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(15, 38, 32, 0.58);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 999px;
    padding: 4px 10px;
    color: #ffffff;
    font-size: 0.78rem;
    backdrop-filter: blur(6px);
}
.hero-pill-btn {
    background: transparent;
    border: none;
    color: #ffffff;
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
    padding: 2px 5px;
    border-radius: 999px;
}
.hero-center-block { text-align: center; max-width: 720px; margin: 12px auto 0; width: 100%; }
.hero-main-title {
    font-family: 'Amiri', serif;
    font-size: 2.5rem;
    font-weight: 700;
    color: #ffffff;
    text-shadow: 0 3px 14px rgba(0, 0, 0, 0.5);
    line-height: 1.25;
}
.hero-main-title span { color: var(--gold-soft); }
.hero-subtitle { color: rgba(255, 255, 255, 0.94); font-size: 0.95rem; margin: 4px 0 14px; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45); }
.hero-search-wrap {
    max-width: 560px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(214, 178, 76, 0.45);
    border-radius: 12px;
    padding: 9px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
}
[data-theme="dark"] .hero-search-wrap { background: rgba(24, 42, 36, 0.95); }
.hero-search-wrap svg { width: 18px; height: 18px; fill: var(--text-muted); flex-shrink: 0; }
.hero-search-wrap input { width: 100%; border: none; outline: none; background: transparent; color: var(--text-main); font-size: 0.9rem; }

.home-content-container { max-width: 1080px; margin: 0 auto; padding: 14px 22px 10px; }
.quick-cards-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 16px; }
.feature-card {
    border-radius: 14px;
    padding: 13px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    cursor: pointer;
    border: 1px solid rgba(20, 58, 49, 0.12);
    box-shadow: 0 6px 16px rgba(15, 42, 35, 0.06);
    text-align: right;
    position: relative;
}
.feature-card:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(15, 42, 35, 0.11); }
.feature-card.locked-nav {
    opacity: 0.65;
    border-color: #c0392b;
    background: var(--surface) !important;
}
.feature-card.locked-nav:hover { transform: none; }
.locked-tag {
    display: inline-block;
    margin-top: 4px;
    padding: 1px 8px;
    border-radius: 999px;
    background: #fee2e2;
    color: #991b1b;
    font-size: 0.68rem;
    font-weight: 700;
}
.sidebar-nav-btn.locked-nav,
.mobile-nav-btn.locked-nav {
    opacity: 0.55;
}
.feature-card-mushaf { background: linear-gradient(135deg, #f3e9f7 0%, #faf6fc 100%); }
.feature-card-listen { background: linear-gradient(135deg, #e7f0fb 0%, #f5f9fe 100%); }
.feature-card-fav { background: linear-gradient(135deg, #fbf3dc 0%, #fefaf0 100%); }
[data-theme="dark"] .feature-card { background: var(--card-bg); border-color: var(--border-color); }
.feature-card-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.feature-icon-box {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--primary);
}
[data-theme="dark"] .feature-icon-box { background: var(--primary-light); }
.feature-icon-box svg { width: 19px; height: 19px; fill: currentColor; }
.feature-card-title { font-size: 0.92rem; font-weight: 800; color: var(--text-main); }
.feature-card-sub { font-size: 0.72rem; color: var(--text-muted); margin-top: 2px; }
.feature-card-arrow { color: var(--text-muted); font-size: 0.95rem; font-weight: 700; }

.daily-split-grid { display: grid; grid-template-columns: 310px minmax(0, 1fr); gap: 14px; align-items: stretch; }
.dhikr-panel {
    background: linear-gradient(160deg, #efe7d4 0%, #f8f4ea 100%);
    border: 1px solid rgba(184, 149, 66, 0.25);
    border-radius: 16px;
    padding: 16px;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
[data-theme="dark"] .dhikr-panel { background: var(--card-bg); border-color: var(--border-color); }
.dhikr-panel-title { text-align: center; font-family: 'Amiri', serif; font-size: 1.15rem; font-weight: 700; color: #6f5319; margin-bottom: 10px; }
[data-theme="dark"] .dhikr-panel-title { color: var(--gold-soft); }
.dhikr-panel-text { font-family: 'Amiri', serif; font-size: 1.12rem; line-height: 1.75; color: var(--text-main); text-align: center; margin-bottom: 12px; }
.dhikr-copy-btn {
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(184, 149, 66, 0.35);
    color: #5a4417;
    border-radius: 8px;
    padding: 5px 10px;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
}
[data-theme="dark"] .dhikr-copy-btn { background: var(--primary-light); color: var(--gold-soft); }
.verse-panel {
    background: linear-gradient(180deg, #fbf8f1 0%, #f4efe3 100%);
    border: 1px solid rgba(184, 149, 66, 0.25);
    border-radius: 16px;
    padding: 18px 24px;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    cursor: pointer;
}
[data-theme="dark"] .verse-panel { background: var(--card-bg); border-color: var(--border-color); }
.verse-panel-label { font-family: 'Amiri', serif; font-size: 1.15rem; font-weight: 700; color: #6f5319; margin-bottom: 8px; }
[data-theme="dark"] .verse-panel-label { color: var(--gold-soft); }
.verse-panel-ayah { font-family: 'Amiri', serif; font-size: 1.9rem; font-weight: 700; color: var(--text-main); line-height: 1.75; margin-bottom: 6px; }
.verse-panel-ref { font-size: 0.88rem; color: var(--text-muted); font-weight: 600; }

.listen-studio-grid { display: grid; grid-template-columns: 290px minmax(0, 1fr); gap: 16px; align-items: start; }
.listen-side-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 18px; padding: 14px; box-shadow: var(--shadow); }
.listen-side-title { font-family: 'Amiri', serif; font-size: 1.2rem; font-weight: 700; color: var(--primary); margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.listen-reciters-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(138px, 1fr)); gap: 8px; }
.reciter-chip-btn { background: var(--surface); border: 1px solid var(--border-color); border-radius: 12px; padding: 9px 10px; color: var(--text-main); font-size: 0.82rem; font-weight: 700; cursor: pointer; text-align: center; }
.reciter-chip-btn.active { background: var(--primary); color: #ffffff; border-color: var(--gold); }
.listen-surah-mini-list { max-height: 380px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; }
.listen-surah-mini-item { width: 100%; border: 1px solid transparent; background: transparent; color: var(--text-main); border-radius: 10px; padding: 8px 10px; display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem; font-weight: 600; cursor: pointer; text-align: right; }
.listen-surah-mini-item:hover { background: var(--primary-light); }
.listen-surah-mini-item.active { background: var(--primary-light); border-color: var(--gold); color: var(--primary); font-weight: 800; }

.digital-recorder-hero {
    position: relative;
    border-radius: 22px;
    overflow: hidden;
    min-height: 220px;
    background-image:
        linear-gradient(135deg, rgba(12, 38, 31, 0.82) 0%, rgba(21, 63, 52, 0.72) 100%),
        url("file_00000000e42881f4a38bc4c2f27942a2.png");
    background-size: cover;
    background-position: center;
    border: 1.5px solid rgba(214, 178, 76, 0.45);
    box-shadow: var(--shadow);
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    color: #ffffff;
    margin-bottom: 14px;
}
.recorder-meta-col { display: flex; align-items: center; gap: 14px; min-width: 0; }
.recorder-artwork-box { width: 76px; height: 76px; border-radius: 18px; overflow: hidden; border: 2px solid var(--gold-soft); flex-shrink: 0; }
.recorder-artwork-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
.recorder-sheikh-badge { font-size: 0.82rem; color: var(--gold-soft); font-weight: 700; margin-bottom: 2px; }
.recorder-surah-heading { font-family: 'Amiri', serif; font-size: 1.85rem; font-weight: 700; line-height: 1.25; }
.recorder-controls-panel {
    background: rgba(10, 26, 21, 0.56);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 16px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}
.recorder-btn { width: 40px; height: 40px; border-radius: 50%; border: none; background: rgba(255, 255, 255, 0.14); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.recorder-btn.active-filter { background: var(--gold-soft); color: #142620; box-shadow: 0 0 0 2px rgba(214, 178, 76, 0.55); }
.recorder-btn.primary-play { width: 48px; height: 48px; background: var(--gold); color: #142620; }
.recorder-btn svg { width: 20px; height: 20px; fill: currentColor; }
.dl-svg-icon-btn {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    border: 1.5px solid var(--gold);
    background: var(--primary);
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
}
.dl-svg-icon-btn.cached { background: var(--primary-light); color: var(--primary); }
.dl-svg-icon-btn svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

.mobile-listen-pickers { display: none; }

.bottom-player-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 78px;
    background: linear-gradient(90deg, #eae3d2 0%, #f5f1e6 50%, #e7dfd0 100%);
    border-top: 1px solid rgba(184, 149, 66, 0.35);
    box-shadow: 0 -6px 24px rgba(12, 38, 31, 0.12);
    z-index: 2500;
    padding: 0 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
}
[data-theme="dark"] .bottom-player-bar {
    background: linear-gradient(90deg, #101f1b 0%, #172b25 50%, #101f1b 100%);
    border-top-color: var(--border-color);
}
.player-track-info { display: flex; align-items: center; gap: 12px; min-width: 195px; }
.player-reciter-avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid var(--gold); flex-shrink: 0; }
.player-track-title { font-size: 0.9rem; font-weight: 800; color: var(--text-main); }
.player-track-sub { font-size: 0.75rem; color: var(--text-muted); }
.player-center-controls { flex: 1; max-width: 640px; display: flex; flex-direction: column; gap: 6px; }
.player-buttons-row { display: flex; align-items: center; justify-content: center; gap: 14px; }
.player-icon-btn { background: transparent; border: none; color: var(--text-main); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 5px; border-radius: 50%; }
.player-icon-btn.active-filter { background: var(--primary); color: #ffffff; }
.player-icon-btn svg { width: 18px; height: 18px; fill: currentColor; }
.player-main-play-btn { width: 36px; height: 36px; border-radius: 50%; border: none; background: var(--primary); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.player-main-play-btn svg { width: 17px; height: 17px; fill: currentColor; }
.player-scrubber-row { display: flex; align-items: center; gap: 10px; font-size: 0.72rem; color: var(--text-muted); font-weight: 700; }
.player-range { flex: 1; height: 4px; accent-color: var(--primary); cursor: pointer; }
.player-right-tools { display: flex; align-items: center; gap: 10px; min-width: 145px; justify-content: flex-end; }
.player-volume-range { width: 76px; height: 4px; accent-color: var(--primary); cursor: pointer; }

.page-section { display: none; }
.page-section.active-page { display: block; animation: fadeInPage 0.25s ease; }
@keyframes fadeInPage { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
.inner-page-container { max-width: 1040px; margin: 18px auto; padding: 0 20px; }
.card-box { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 16px; padding: 18px; box-shadow: var(--shadow); margin-bottom: 14px; }
.ayah-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 15px; padding: 18px; margin-bottom: 12px; box-shadow: var(--shadow); }
.ayah-card.playing-ayah { border-color: var(--gold); background: var(--primary-light); }
.ayah-ar { font-family: 'Amiri', serif; font-size: var(--arabic-font-size); line-height: 2.2; color: var(--text-main); margin-bottom: 10px; text-align: right; }
.ayah-en { font-size: var(--trans-font-size); color: var(--text-muted); direction: ltr; text-align: left; border-top: 1px dashed var(--border-color); padding-top: 8px; }

.action-pill-btn { background: var(--primary); color: #ffffff; border: none; border-radius: 9px; padding: 7px 12px; font-size: 0.78rem; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px; flex-shrink: 0; }
.action-pill-btn.secondary { background: var(--primary-light); color: var(--primary); }
.action-pill-btn.danger { background: #c0392b; color: #ffffff; }
.pill-submit-btn { background: linear-gradient(135deg, var(--primary), var(--primary-deep)); color: #ffffff; border: 1px solid var(--gold); padding: 11px 16px; border-radius: 12px; font-weight: 500; cursor: pointer; width: 100%; }

.stars-row { display: flex; justify-content: center; gap: 8px; margin: 12px 0 6px; }
.star-btn { background: var(--bg-color); border: 1px solid var(--border-color); color: var(--text-muted); width: 40px; height: 40px; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.star-btn.active { background: var(--primary-light); border-color: var(--gold); color: var(--gold); }
.comment-textarea { width: 100%; min-height: 88px; padding: 12px; border-radius: 12px; border: 1px solid var(--border-color); background: var(--surface); color: var(--text-main); margin-bottom: 10px; outline: none; }
.comment-item { background: var(--surface); border: 1px solid var(--border-color); border-radius: 12px; padding: 12px; margin-bottom: 8px; }
.comment-item.pinned { border-color: var(--gold); background: var(--primary-light); }
.admin-reply-box { margin-top: 8px; padding: 8px 10px; border-radius: 10px; background: var(--card-bg); border-right: 3px solid var(--gold); font-size: 0.84rem; }

.admin-drawer-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); z-index: 3200; display: none; backdrop-filter: blur(3px); }
.admin-drawer-panel {
    --role-accent: var(--gold);
    --role-soft: var(--primary-light);
    --role-text: var(--primary);
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    max-width: 780px;
    margin: 0 auto;
    background: var(--card-bg);
    border-top: 2px solid var(--role-accent);
    border-radius: 22px 22px 0 0;
    padding: 16px 16px 28px;
    max-height: 88vh;
    overflow-y: auto;
    z-index: 3201;
    box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.22);
    transform: translateY(100%);
    transition: transform 0.28s ease;
    font-weight: 300;
}
.admin-drawer-panel.show { transform: translateY(0); }

.admin-drawer-panel[data-admin-role="owner"] {
    --role-accent: #d6b24c;
    --role-soft: rgba(214, 178, 76, 0.16);
    --role-text: #8a6412;
}
[data-theme="dark"] .admin-drawer-panel[data-admin-role="owner"] {
    --role-accent: #e2be52;
    --role-soft: rgba(226, 190, 82, 0.18);
    --role-text: #f8e39d;
}

.admin-drawer-panel[data-admin-role="moderator"] {
    --role-accent: #7c3aed;
    --role-soft: rgba(124, 58, 237, 0.12);
    --role-text: #6d28d9;
}
[data-theme="dark"] .admin-drawer-panel[data-admin-role="moderator"] {
    --role-accent: #a78bfa;
    --role-soft: rgba(167, 139, 250, 0.18);
    --role-text: #ddd6fe;
}

.admin-drawer-panel[data-admin-role="general"] {
    --role-accent: #2563eb;
    --role-soft: rgba(37, 99, 235, 0.12);
    --role-text: #1d4ed8;
}
[data-theme="dark"] .admin-drawer-panel[data-admin-role="general"] {
    --role-accent: #60a5fa;
    --role-soft: rgba(96, 165, 250, 0.18);
    --role-text: #bfdbfe;
}

.admin-drawer-panel[data-admin-role] .admin-accordion-group {
    border-color: color-mix(in srgb, var(--role-accent) 32%, var(--border-color));
}
.admin-drawer-panel[data-admin-role] .admin-accordion-toggle-pill,
.admin-drawer-panel[data-admin-role] .admin-accordion-arrow,
.admin-drawer-panel[data-admin-role] .admin-stat-num {
    color: var(--role-text);
}
.admin-drawer-panel[data-admin-role] .admin-accordion-group.open .admin-accordion-toggle-pill {
    background: var(--role-soft);
    border-color: var(--role-accent);
}
.admin-drawer-panel[data-admin-role] .pill-submit-btn {
    background: linear-gradient(135deg, var(--role-accent), color-mix(in srgb, var(--role-accent) 72%, #000000));
    color: #ffffff;
    border-color: var(--role-accent);
}
.admin-drawer-panel[data-admin-role="owner"] .pill-submit-btn {
    color: #182924;
}

.admin-accordion-group { border: 1px solid var(--border-color); border-radius: 14px; background: var(--surface); margin-bottom: 8px; overflow: hidden; }
.admin-accordion-trigger {
    width: 100%;
    border: none;
    background: transparent;
    color: var(--text-main);
    padding: 11px 13px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 0.88rem;
    font-weight: 400;
    letter-spacing: 0.1px;
    cursor: pointer;
    text-align: right;
}
.admin-accordion-trigger:hover { background: var(--primary-light); }
.admin-accordion-body { display: none; padding: 10px 13px 13px; border-top: 1px solid var(--border-color); background: var(--card-bg); font-weight: 300; }
.admin-accordion-group.open .admin-accordion-body { display: block; }
.admin-accordion-toggle-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 9px;
    border-radius: 999px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    color: var(--primary);
    font-size: 0.74rem;
    font-weight: 400;
    flex-shrink: 0;
}
.admin-accordion-group.open .admin-accordion-toggle-pill {
    background: var(--primary-light);
    border-color: var(--gold);
}
.admin-accordion-arrow { font-size: 0.76rem; color: var(--primary); transition: transform 0.2s ease; }
.admin-accordion-group.open .admin-accordion-arrow { transform: rotate(180deg); }

.admin-field-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px dashed var(--border-color); font-size: 0.85rem; font-weight: 300; }
.admin-field-row:last-child { border-bottom: none; }

.admin-input {
    width: 100%;
    min-width: 0;
    background: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: 9px;
    padding: 8px 10px;
    color: var(--text-main);
    font-size: 0.84rem;
    font-weight: 300;
    outline: none;
}
.admin-stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.admin-stat-card { background: var(--surface); border: 1px solid var(--border-color); border-radius: 12px; padding: 10px; text-align: center; }
.admin-stat-num { font-size: 1.15rem; font-weight: 400; color: var(--primary); }
.admin-stat-label { font-size: 0.72rem; font-weight: 300; color: var(--text-muted); }
.locked-pages-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.lock-page-chip { border: 1px solid var(--border-color); background: var(--surface); color: var(--text-main); border-radius: 999px; padding: 5px 11px; font-size: 0.78rem; font-weight: 400; cursor: pointer; }
.lock-page-chip.active { background: var(--primary); color: #ffffff; border-color: var(--gold); }
.page-lock-banner { background: var(--card-bg); border: 1.5px solid #c0392b; border-radius: 16px; padding: 22px; text-align: center; box-shadow: var(--shadow); }
.mod-login-box { background: var(--surface); border: 1px solid var(--border-color); border-radius: 14px; padding: 12px; margin-bottom: 10px; }
.mod-session-badge {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: var(--role-soft);
    border: 1.5px solid var(--role-accent);
    border-radius: 12px;
    padding: 9px 12px;
    margin-bottom: 10px;
    font-size: 0.84rem;
    font-weight: 400;
    color: var(--role-text);
}

.admin-sub-box { background: var(--surface); border: 1px solid var(--border-color); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; width: 100%; font-weight: 300; }
.mod-card-item { background: var(--surface); border: 1px solid var(--border-color); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 6px; font-weight: 300; }
.status-badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; font-weight: 400; background: var(--primary-light); color: var(--primary); }
.status-badge.warn { background: #fef3c7; color: #92400e; }
.status-badge.danger { background: #fee2e2; color: #991b1b; }
.log-item { font-size: 0.78rem; font-weight: 300; padding: 6px 4px; border-bottom: 1px dashed var(--border-color); display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }

.app-prompt-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.app-prompt-desc { font-size: 0.86rem; font-weight: 300; color: var(--text-muted); line-height: 1.55; }
.app-prompt-label { font-size: 0.8rem; font-weight: 400; color: var(--text-main); }
.app-prompt-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 4px; }

.mobile-top-bar, .mobile-bottom-nav { display: none; }
@media (max-width: 920px) {
    body { padding-bottom: 132px; }
    .app-shell { grid-template-columns: 1fr; min-height: auto; }
    .desktop-sidebar { display: none; }
    .mobile-top-bar { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--sidebar-bg); color: #ffffff; position: sticky; top: 0; z-index: 2200; }
    .mobile-top-brand { display: flex; align-items: center; gap: 8px; font-family: 'Amiri', serif; font-size: 1.25rem; font-weight: 700; color: var(--gold-soft); }
    .mobile-top-brand img { width: 30px; height: 30px; border-radius: 8px; object-fit: cover; }
    .hero-banner { min-height: 220px; padding: 14px 14px 22px; }
    .hero-main-title { font-size: 1.95rem; }
    .home-content-container { padding: 12px 14px; }
    .quick-cards-row { grid-template-columns: 1fr; gap: 10px; }
    .daily-split-grid { grid-template-columns: 1fr; }
    .listen-studio-grid { grid-template-columns: 1fr; }
    .listen-desktop-only { display: none; }
    .mobile-listen-pickers { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
    .digital-recorder-hero { flex-direction: column; align-items: stretch; text-align: center; margin-bottom: 0; }
    .recorder-meta-col, .recorder-controls-panel { justify-content: center; }
    .verse-panel-ayah { font-size: 1.55rem; }
    .bottom-player-bar { bottom: 58px; height: 68px; padding: 0 12px; gap: 10px; }
    .player-right-tools { display: none; }
    .player-track-info { min-width: auto; }
    .mobile-bottom-nav { display: flex; position: fixed; bottom: 0; left: 0; right: 0; height: 58px; background: var(--card-bg); border-top: 1px solid var(--border-color); z-index: 2600; justify-content: space-around; align-items: center; padding: 0 4px; }
    .mobile-nav-btn { background: none; border: none; color: var(--text-muted); font-size: 0.68rem; font-weight: 700; display: flex; flex-direction: column; align-items: center; gap: 2px; cursor: pointer; padding: 4px; white-space: nowrap; }
    .mobile-nav-btn.active { color: var(--primary); }
    .mobile-nav-btn svg { width: 18px; height: 18px; fill: currentColor; }
}
@media (max-width: 560px) {
    .mobile-listen-pickers { grid-template-columns: 1fr; }
}
