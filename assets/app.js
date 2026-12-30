(() => {
  const GITHUB_USER = "dev-huthaifa";
  const CACHE_KEY = "dev_huthaifa_repos_v1";
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const I18N = {
    ar: {
      skipToProjects: "تخطي إلى المشاريع",
      brandRole: "مهندس برمجيات",
      navFeatured: "المميزة",
      navProjects: "كل المشاريع",
      navStack: "الخبرات",
      navPolicies: "التحقق والسياسات",
      heroLocation: "صنعاء، اليمن · متاح للمشاريع التقنية",
      heroName: "م. حذيفة عارف",
      heroBio:
        "مهندس برمجيات متكامل ومطور تطبيقات موبايل وويب باستخدام Kotlin و Flutter و React و Node.js، ومصمم أنظمة شبكات MikroTik وحلول جودة الخدمة وأتمتة وكلاء الذكاء الاصطناعي.",
      btnGithub: "حساب GitHub",
      btnWhatsapp: "واتساب",
      btnEmail: "البريد الإلكتروني",
      statProjects: "مشاريع منشورة",
      statStars: "نجوم GitHub",
      statForks: "نسخ Fork",
      statSync: "آخر تحديث",
      featuredTitle: "مشاريع مختارة",
      featuredSubtitle: "أبرز الأنظمة والمشاريع مفتوحة المصدر المختبرة في بيئات عمل حقيقية.",
      allProjectsTitle: "دليل المشاريع",
      allProjectsSubtitle: "يتحدث تلقائياً من مستودعات GitHub العامة بالإضافة إلى المشاريع المضافة يدوياً.",
      syncedLive: "متزامن مباشرة مع GitHub — يُضاف أي مستودع عام جديد تلقائياً.",
      viewGrid: "شبكة",
      viewList: "قائمة",
      searchPlaceholder: "ابحث عن مشروع، لغة، أو تقنية...",
      sortUpdated: "الأحدث تحديثاً",
      sortStars: "الأكثر نجوماً",
      sortName: "الترتيب الأبجدي",
      emptyMessage: "لا توجد مشاريع مطابقة للبحث الحالي.",
      resetFilters: "إعادة عرض الكل",
      detailsBtn: "التفاصيل",
      sourceBtn: "الكود",
      copyBtn: "نسخ",
      copiedToast: "تم نسخ الأمر بنجاح",
      highlightsTitle: "أبرز المميزات",
      updatedLabel: "آخر تحديث",
      stackTitle: "المهارات والتخصصات الهندسية",
      stackSubtitle: "التقنيات والمنهجيات الأساسية التي أعتمد عليها في بناء التطبيقات والأنظمة.",
      stackMobile: "تطبيقات الموبايل والأمن",
      stackWeb: "تطوير الويب المتكامل",
      stackAI: "الذكاء الاصطناعي والأتمتة",
      stackNet: "الشبكات والبنية التحتية",
      policyTitle: "التحقق الرسمي وسياسات الإعلانات",
      policyBody:
        "يُعد هذا النطاق المرجع الرسمي المعتمد لتوثيق ملف app-ads.txt القياسي الصادر عن IAB لشبكات Google AdMob و Unity Ads الخاصة بتطبيقات المطور.",
      btnContactDev: "التواصل مع المطور",
      footerCopy: "© 2026 Eng. Huthaifa Aref. جميع الحقوق محفوظة.",
      backToTop: "العودة للأعلى",
      categories: {
        all: "الكل",
        ai: "ذكاء اصطناعي ومهارات",
        mobile: "موبايل",
        networking: "شبكات وأنظمة",
        web: "ويب وأدوات"
      }
    },
    en: {
      skipToProjects: "Skip to projects",
      brandRole: "Software Engineer",
      navFeatured: "Featured",
      navProjects: "All Projects",
      navStack: "Expertise",
      navPolicies: "Verification",
      heroLocation: "Sana'a, Yemen · Available for engineering work",
      heroName: "Eng. Huthaifa Aref",
      heroBio:
        "Full-Stack Software Engineer building mobile & web applications with Kotlin, Flutter, React, and Node.js, alongside production MikroTik QoS systems and open-source AI agent skills.",
      btnGithub: "GitHub Profile",
      btnWhatsapp: "WhatsApp",
      btnEmail: "Email",
      statProjects: "Public Projects",
      statStars: "GitHub Stars",
      statForks: "Forks",
      statSync: "Latest Update",
      featuredTitle: "Featured Work",
      featuredSubtitle: "Selected open-source and production-tested engineering systems.",
      allProjectsTitle: "Projects Directory",
      allProjectsSubtitle: "Automatically synced with public GitHub repositories plus curated catalog entries.",
      syncedLive: "Synced live from GitHub — new public repositories appear automatically.",
      viewGrid: "Grid",
      viewList: "List",
      searchPlaceholder: "Search projects, languages, or tags...",
      sortUpdated: "Recently Updated",
      sortStars: "Most Stars",
      sortName: "Alphabetical",
      emptyMessage: "No projects match your current filters.",
      resetFilters: "Reset filters",
      detailsBtn: "Details",
      sourceBtn: "Source",
      copyBtn: "Copy",
      copiedToast: "Command copied to clipboard",
      highlightsTitle: "Key Highlights",
      updatedLabel: "Last updated",
      stackTitle: "Core Engineering Stack",
      stackSubtitle: "Technologies and disciplines used to ship reliable software and network systems.",
      stackMobile: "Mobile & Security",
      stackWeb: "Full-Stack Web",
      stackAI: "AI & Agent Skills",
      stackNet: "Networking & QoS",
      policyTitle: "Developer Verification & Ad Policies",
      policyBody:
        "Official authorized domain hosting the IAB app-ads.txt verification file for Google AdMob and Unity Ads across published mobile apps.",
      btnContactDev: "Contact Developer",
      footerCopy: "© 2026 Eng. Huthaifa Aref. All rights reserved.",
      backToTop: "Back to top",
      categories: {
        all: "All",
        ai: "AI & Skills",
        mobile: "Mobile",
        networking: "Networking",
        web: "Web & Tools"
      }
    }
  };

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "ar",
    theme: localStorage.getItem("portfolio_theme") || "dark",
    category: "all",
    search: "",
    sort: "updated",
    view: "grid",
    projects: [],
    synced: false
  };

  const el = {
    langToggle: document.getElementById("langToggle"),
    themeToggle: document.getElementById("themeToggle"),
    featuredGrid: document.getElementById("featuredGrid"),
    filterTabs: document.getElementById("filterTabs"),
    projectsContainer: document.getElementById("projectsContainer"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    viewGrid: document.getElementById("viewGrid"),
    viewList: document.getElementById("viewList"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    syncStatus: document.getElementById("syncStatus"),
    statProjects: document.getElementById("statProjects"),
    statStars: document.getElementById("statStars"),
    statForks: document.getElementById("statForks"),
    statUpdated: document.getElementById("statUpdated"),
    modal: document.getElementById("projectModal"),
    modalClose: document.getElementById("modalClose"),
    modalContent: document.getElementById("modalContent"),
    toast: document.getElementById("toast")
  };

  function t(key) {
    return I18N[state.lang][key] || key;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inferCategory(repo) {
    const hay = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")} ${repo.language || ""}`.toLowerCase();
    if (/mikrotik|routeros|qos|network|starlink|hotspot|isp|wifi/.test(hay)) return "networking";
    if (/skill|prompt|ai|llm|agent|claude|gpt|ml|nlp/.test(hay)) return "ai";
    if (/android|kotlin|flutter|dart|swift|mobile|vault|camera|apk/.test(hay)) return "mobile";
    return "web";
  }

  function formatDate(iso) {
    if (!iso) return "—";
    try {
      const date = new Date(iso);
      return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short"
      }).format(date);
    } catch {
      return iso.slice(0, 10);
    }
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("copiedToast"));
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      showToast(t("copiedToast"));
    }
  }

  async function fetchGitHubRepos() {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.data)) {
          return parsed.data;
        }
      }
    } catch {}

    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
    return data;
  }

  async function loadProjects() {
    let curated = [];
    try {
      const res = await fetch("data/projects.json");
      if (res.ok) {
        const json = await res.json();
        curated = Array.isArray(json.projects) ? json.projects : [];
      }
    } catch {}

    const byRepo = new Map();
    curated.forEach((item) => {
      byRepo.set((item.repo || item.id).toLowerCase(), { ...item });
    });

    try {
      const repos = await fetchGitHubRepos();
      repos.forEach((r) => {
        if (r.fork || r.archived || r.name.toLowerCase() === `${GITHUB_USER}.github.io`) return;
        const key = r.name.toLowerCase();
        if (byRepo.has(key)) {
          const existing = byRepo.get(key);
          existing.stars = r.stargazers_count;
          existing.forks = r.forks_count;
          existing.updatedAt = r.pushed_at || existing.updatedAt;
          if (!existing.githubUrl) existing.githubUrl = r.html_url;
          if (Array.isArray(r.topics) && r.topics.length) {
            existing.tags = Array.from(new Set([...(existing.tags || []), ...r.topics])).slice(0, 7);
          }
        } else {
          byRepo.set(key, {
            id: key,
            repo: r.name,
            featured: false,
            category: inferCategory(r),
            status: "open-source",
            title: { ar: r.name, en: r.name },
            summary: {
              ar: r.description || "مشروع مفتوح المصدر على GitHub.",
              en: r.description || "Open-source project on GitHub."
            },
            highlights: { ar: [], en: [] },
            language: r.language || "Code",
            tags: (r.topics || []).slice(0, 6),
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            updatedAt: r.pushed_at || "",
            githubUrl: r.html_url,
            primaryAction: {
              label: { ar: "عرض المستودع", "en": "View Repo" },
              url: r.homepage || r.html_url
            },
            installCommand: ""
          });
        }
      });
      state.synced = true;
    } catch {
      state.synced = false;
    }

    state.projects = Array.from(byRepo.values());
    renderAll();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("portfolio_theme", state.theme);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    el.langToggle.textContent = state.lang === "ar" ? "EN" : "ع";
    document.title =
      state.lang === "ar"
        ? "م. حذيفة عارف | مهندس برمجيات ونظم شبكات"
        : "Eng. Huthaifa Aref | Software Engineer & Network Admin";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
    });
    if (state.synced) {
      el.syncStatus.textContent = t("syncedLive");
    }
    localStorage.setItem("portfolio_lang", state.lang);
  }

  function renderStats() {
    const totalStars = state.projects.reduce((acc, p) => acc + (p.stars || 0), 0);
    const totalForks = state.projects.reduce((acc, p) => acc + (p.forks || 0), 0);
    const latest = state.projects
      .map((p) => p.updatedAt)
      .filter(Boolean)
      .sort()
      .pop();

    el.statProjects.textContent = String(state.projects.length);
    el.statStars.textContent = String(totalStars);
    el.statForks.textContent = String(totalForks);
    el.statUpdated.textContent = latest ? formatDate(latest) : "2026";
  }

  function renderFeatured() {
    const featured = state.projects.filter((p) => p.featured).slice(0, 3);
    el.featuredGrid.innerHTML = featured
      .map((p) => {
        const catLabel = I18N[state.lang].categories[p.category] || p.category;
        const installHtml = p.installCommand
          ? `<div class="install-box">
               <code>${escapeHtml(p.installCommand)}</code>
               <button class="copy-mini" type="button" data-copy="${escapeHtml(p.installCommand)}">${escapeHtml(t("copyBtn"))}</button>
             </div>`
          : "";
        return `
          <article class="featured-card">
            <div class="card-top">
              <span class="category-badge">${escapeHtml(catLabel)}</span>
              <span class="metric-pair" aria-label="stars and forks">
                <span>★ ${p.stars || 0}</span>
                <span>⑂ ${p.forks || 0}</span>
              </span>
            </div>
            <div>
              <h3>${escapeHtml(p.title[state.lang] || p.title.en)}</h3>
              <p class="card-repo">${escapeHtml(p.repo)}</p>
            </div>
            <p class="card-desc">${escapeHtml(p.summary[state.lang] || p.summary.en)}</p>
            ${installHtml}
            <div class="tag-row">
              ${(p.tags || []).slice(0, 4).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="card-footer">
              <button class="btn btn-ghost" type="button" data-open="${escapeHtml(p.id)}">${escapeHtml(t("detailsBtn"))}</button>
              <div class="card-links">
                <a class="btn btn-secondary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("sourceBtn"))}</a>
                ${p.primaryAction && p.primaryAction.url !== p.githubUrl ? `<a class="btn btn-primary" href="${escapeHtml(p.primaryAction.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.primaryAction.label[state.lang] || p.primaryAction.label.en)}</a>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderTabs() {
    const counts = { all: state.projects.length };
    state.projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    const order = ["all", "ai", "mobile", "networking", "web"].filter((k) => k === "all" || counts[k]);
    el.filterTabs.innerHTML = order
      .map((key) => {
        const active = state.category === key ? "active" : "";
        return `
          <button class="filter-tab ${active}" role="tab" aria-selected="${state.category === key}" type="button" data-category="${key}">
            <span>${escapeHtml(I18N[state.lang].categories[key] || key)}</span>
            <span class="tab-count">${counts[key] || 0}</span>
          </button>
        `;
      })
      .join("");
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    const list = state.projects.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (!q) return true;
      const hay = [
        p.repo,
        p.title.ar,
        p.title.en,
        p.summary.ar,
        p.summary.en,
        p.language,
        ...(p.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === "stars") return (b.stars || 0) - (a.stars || 0);
      if (state.sort === "name") return (a.title[state.lang] || a.repo).localeCompare(b.title[state.lang] || b.repo);
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    });
    return list;
  }

  function renderDirectory() {
    const filtered = getFilteredProjects();
    el.projectsContainer.className = state.view === "list" ? "projects-list" : "projects-grid";
    el.emptyState.hidden = filtered.length > 0;

    el.projectsContainer.innerHTML = filtered
      .map((p) => {
        return `
          <article class="project-card">
            <div class="project-main">
              <div class="card-top">
                <span class="lang-dot">${escapeHtml(p.language || "Code")}</span>
                <span class="metric-pair">
                  <span>★ ${p.stars || 0}</span>
                  <span>${escapeHtml(formatDate(p.updatedAt))}</span>
                </span>
              </div>
              <h3>${escapeHtml(p.title[state.lang] || p.title.en)}</h3>
              <p class="card-repo">${escapeHtml(p.repo)}</p>
              <p class="card-desc">${escapeHtml(p.summary[state.lang] || p.summary.en)}</p>
            </div>
            <div class="card-footer">
              <button class="btn btn-ghost" type="button" data-open="${escapeHtml(p.id)}">${escapeHtml(t("detailsBtn"))}</button>
              <a class="btn btn-secondary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("sourceBtn"))}</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openModal(id) {
    const p = state.projects.find((item) => item.id === id);
    if (!p) return;
    const catLabel = I18N[state.lang].categories[p.category] || p.category;
    const highlights = (p.highlights && p.highlights[state.lang]) || [];
    el.modalContent.innerHTML = `
      <div class="card-top" style="margin-bottom: 12px; padding-inline-end: 40px;">
        <span class="category-badge">${escapeHtml(catLabel)}</span>
        <span class="metric-pair">★ ${p.stars || 0} &nbsp; ⑂ ${p.forks || 0}</span>
      </div>
      <h2 id="modalTitle" style="margin: 0 0 4px; font-size: 22px;">${escapeHtml(p.title[state.lang] || p.title.en)}</h2>
      <p class="card-repo" style="margin-bottom: 14px;">${escapeHtml(p.repo)} · ${escapeHtml(p.language || "")} · ${escapeHtml(t("updatedLabel"))}: ${escapeHtml(formatDate(p.updatedAt))}</p>
      <p style="margin: 0 0 14px; font-size: 14.5px;">${escapeHtml(p.summary[state.lang] || p.summary.en)}</p>
      ${p.installCommand ? `<div class="install-box" style="margin-bottom: 16px;"><code>${escapeHtml(p.installCommand)}</code><button class="copy-mini" type="button" data-copy="${escapeHtml(p.installCommand)}">${escapeHtml(t("copyBtn"))}</button></div>` : ""}
      ${highlights.length ? `<h3 style="margin: 14px 0 6px; font-size: 15px;">${escapeHtml(t("highlightsTitle"))}</h3><ul class="modal-highlights">${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>` : ""}
      <div class="tag-row" style="margin-top: 18px;">
        ${(p.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="hero-actions" style="margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--border);">
        <a class="btn btn-primary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("sourceBtn"))}</a>
        ${p.primaryAction && p.primaryAction.url !== p.githubUrl ? `<a class="btn btn-secondary" href="${escapeHtml(p.primaryAction.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.primaryAction.label[state.lang] || p.primaryAction.label.en)}</a>` : ""}
      </div>
    `;
    el.modal.hidden = false;
    el.modalClose.focus();
  }

  function closeModal() {
    el.modal.hidden = true;
  }

  function renderAll() {
    applyTheme();
    applyLanguage();
    renderStats();
    renderFeatured();
    renderTabs();
    renderDirectory();
  }

  // Event listeners
  el.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    renderAll();
  });

  el.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDirectory();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderDirectory();
  });

  el.viewGrid.addEventListener("click", () => {
    state.view = "grid";
    el.viewGrid.classList.add("active");
    el.viewGrid.setAttribute("aria-pressed", "true");
    el.viewList.classList.remove("active");
    el.viewList.setAttribute("aria-pressed", "false");
    renderDirectory();
  });

  el.viewList.addEventListener("click", () => {
    state.view = "list";
    el.viewList.classList.add("active");
    el.viewList.setAttribute("aria-pressed", "true");
    el.viewGrid.classList.remove("active");
    el.viewGrid.setAttribute("aria-pressed", "false");
    renderDirectory();
  });

  el.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    el.searchInput.value = "";
    renderTabs();
    renderDirectory();
  });

  document.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-category]");
    if (tab) {
      state.category = tab.getAttribute("data-category");
      renderTabs();
      renderDirectory();
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.getAttribute("data-copy"));
      return;
    }
    const openBtn = e.target.closest("[data-open]");
    if (openBtn) {
      openModal(openBtn.getAttribute("data-open"));
    }
  });

  el.modalClose.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.modal.hidden) closeModal();
  });

  applyTheme();
  applyLanguage();
  loadProjects();
})();
