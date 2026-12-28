/*
 * Efilism RUS — Единая навигация и синхронизация темы для всего портала.
 * Чтобы добавить новый раздел или обновить счетчик, достаточно отредактировать список NAV_ITEMS ниже.
 */
(function () {
  const THEME_KEY = "efilism_site_theme";

  const NAV_ITEMS = [
    { href: "start.html", label: "Старт", match: ["start.html"] },
    { href: "concept.html", label: "Концепт", match: ["concept.html"] },
    { href: "index.html", label: "ЧаВО (73)", match: ["index.html", ""] },
    { href: "glossary.html", label: "Глоссарий (60)", match: ["glossary.html"] },
    { href: "wiki.html", label: "Вики", match: ["wiki.html"] },
    { href: "book.html", label: "Книга", match: ["book.html"] },
    { href: "roadmap.html", label: "Дорожная карта", match: ["roadmap.html"] },
    { href: "translations.html", label: "Переводы (186)", match: ["translations.html", "article_gary_bio.html", "article_gary_system.html", "article_metzinger_system.html"] },
    { href: "library.html", label: "Библиотека (45)", match: ["library.html"] },
    { href: "academic.html", label: "Академия (77)", match: ["academic.html"] },
    { href: "magazine/index.html", label: "Журнал (10)", match: ["magazine/index.html"] },
    { href: "efilism_compass.html", label: "Компас (тест)", match: ["efilism_compass.html"] },
    { href: "pratt.html", label: "Возражения (62)", match: ["pratt.html"] },
    { href: "efilism_rus.html", label: "Поддержка", match: ["efilism_rus.html"] },
    { href: "https://bohdan19p-bit.github.io/efilism-atlas/", label: "Атлас v3.8", external: true }
  ];

  function getCurrentFile() {
    const path = window.location.pathname || "";
    const parts = path.split("/");
    const last = parts[parts.length - 1] || "";
    return last.toLowerCase();
  }

  function injectStyles() {
    if (document.getElementById("ef-unified-nav-style")) return;
    const style = document.createElement("style");
    style.id = "ef-unified-nav-style";
    style.textContent = `
      .ef-site-nav {
        background: #FFFFFF;
        border-bottom: 1px solid #E2E8F0;
        box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        position: relative;
        z-index: 50;
      }
      html[data-theme="dark"] .ef-site-nav,
      html.dark .ef-site-nav {
        background: #121722;
        border-bottom-color: #252f42;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
      }
      .ef-nav-inner {
        max-width: 1040px;
        margin: 0 auto;
        padding: 10px 16px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .ef-nav-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ef-brand {
        font-weight: 700;
        font-size: 0.95rem;
        color: #1B365D;
        text-decoration: none;
        letter-spacing: 0.01em;
      }
      html[data-theme="dark"] .ef-brand,
      html.dark .ef-brand {
        color: #E6EDF7;
      }
      .ef-theme-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 600;
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid #CBD5E1;
        background: #F8FAFC;
        color: #334155;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }
      .ef-theme-btn:hover {
        background: #EBF2F8;
        border-color: #94A3B8;
        color: #1B365D;
      }
      html[data-theme="dark"] .ef-theme-btn,
      html.dark .ef-theme-btn {
        background: #1B2434;
        border-color: #334155;
        color: #CBD5E1;
      }
      html[data-theme="dark"] .ef-theme-btn:hover,
      html.dark .ef-theme-btn:hover {
        background: #243047;
        color: #FFFFFF;
      }
      .ef-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .ef-tab {
        font-size: 0.82rem;
        font-weight: 600;
        color: #475569;
        text-decoration: none;
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid transparent;
        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
      }
      .ef-tab:hover {
        color: #1B365D;
        background: #F1F5F9;
      }
      .ef-tab.active {
        background: #1B365D;
        color: #FFFFFF;
      }
      html[data-theme="dark"] .ef-tab,
      html.dark .ef-tab {
        color: #9AA8BF;
      }
      html[data-theme="dark"] .ef-tab:hover,
      html.dark .ef-tab:hover {
        color: #FFFFFF;
        background: rgba(255, 255, 255, 0.08);
      }
      html[data-theme="dark"] .ef-tab.active,
      html.dark .ef-tab.active {
        background: #2B5B84;
        color: #FFFFFF;
      }
      @media (max-width: 720px) {
        .ef-nav-inner {
          padding: 10px 12px;
          gap: 8px;
        }
        .ef-brand {
          font-size: 0.88rem;
        }
        .ef-tabs {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
          width: 100%;
        }
        .ef-tab {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 7px 8px;
          font-size: 12.5px;
          line-height: 1.25;
          border: 1px solid #D8DEE9;
          border-radius: 9px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        html[data-theme="dark"] .ef-tab,
        html.dark .ef-tab {
          border-color: #252F42;
        }
        .ef-tabs .ef-tab:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }
      }

      /* Универсальная темная тема для справочников и статей без встроенного переключателя */
      html[data-theme="dark"] body.ef-auto-dark {
        --primary: #93C5FD;
        --accent: #60A5FA;
        --accent-soft: #1E293B;
        --bg: #0D1117;
        --card: #161D2B;
        --border: #252F42;
        --text: #E2E8F0;
        --muted: #94A3B8;
        --ok: #4ADE80;
        --ok-bg: #143322;
        --warn-bg: #2A161B;
        --warn-border: #7F1D1D;
        --warn-text: #FCA5A5;
        background: #0D1117 !important;
        color: #E2E8F0 !important;
      }
      html[data-theme="dark"] body.ef-auto-dark input,
      html[data-theme="dark"] body.ef-auto-dark select,
      html[data-theme="dark"] body.ef-auto-dark textarea {
        background: #0F172A !important;
        color: #E2E8F0 !important;
        border-color: #334155 !important;
      }
      html[data-theme="dark"] body.ef-auto-dark a {
        color: #93C5FD;
      }
      html[data-theme="dark"] body.ef-auto-dark .ef-tab.active {
        color: #FFFFFF !important;
      }
    `;
    document.head.appendChild(style);
  }

  function getSavedTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") return t;
    } catch (e) {}
    return "light";
  }

  function applyTheme(theme) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_KEY, mode);
      localStorage.setItem("efilism_pratt_theme", JSON.stringify(mode));
    } catch (e) {}

    const navBtn = document.getElementById("efThemeToggle");
    if (navBtn) {
      navBtn.textContent = mode === "dark" ? "☀ Светлая" : "☾ Темная";
    }
    const prattBtn = document.getElementById("themeBtn");
    if (prattBtn) {
      prattBtn.textContent = mode === "dark" ? "Светлая тема" : "Темная тема";
    }
  }

  function renderNav() {
    const mount = document.getElementById("efilism-site-nav");
    if (!mount) return;
    const cur = getCurrentFile();

    const linksHtml = NAV_ITEMS.map(item => {
      const isActive = !item.external && item.match && item.match.includes(cur);
      const attrs = item.external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${item.href}" class="ef-tab${isActive ? " active" : ""}"${attrs}>${item.label}</a>`;
    }).join("");

    mount.innerHTML = `
      <nav class="ef-site-nav" aria-label="Навигация Efilism RUS">
        <div class="ef-nav-inner">
          <div class="ef-nav-top">
            <a href="start.html" class="ef-brand">Efilism RUS · 2026</a>
            <button type="button" class="ef-theme-btn" id="efThemeToggle" aria-label="Переключить тему">☾ Темная</button>
          </div>
          <div class="ef-tabs">${linksHtml}</div>
        </div>
      </nav>
    `;

    const btn = document.getElementById("efThemeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  injectStyles();
  renderNav();
  applyTheme(getSavedTheme());

  // Синхронизация, если на странице нажали внутреннюю кнопку смены темы
  document.addEventListener("click", function (e) {
    const localBtn = e.target.closest("#themeToggle, #themeBtn");
    if (!localBtn) return;
    setTimeout(function () {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark" ||
                     document.documentElement.classList.contains("dark");
      applyTheme(isDark ? "dark" : "light");
    }, 30);
  });
})();