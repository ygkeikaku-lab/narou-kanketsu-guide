/* ==========================================================================
   なろう完結作品紹介 — Interactive Logic & Affiliate Config
   ========================================================================== */

/**
 * ▼ アフィリエイトリンク設定（ASP登録後にURLを貼り替えるだけで有効化されます）
 * 空文字 "" のままの場合は「差し替え枠です」の案内トーストを表示します。
 */
const AFFILIATE_LINKS = {
  "work-1": "",  // 本好きの下剋上 書籍版
  "work-2": "",  // 狼は眠らない 書籍版
  "work-7": "",  // 呪術師は勇者になれない 書籍版
  "work-8": "",  // 白の平民魔法使い 書籍版
  "work-9": "",  // かみがみ〜最も弱き反逆者〜 書籍版
  "work-10": "", // 冒険家になろう！ 書籍版
  "extra-1": "", // 強欲のスキルコレクター 書籍版
  "extra-2": "", // 隻眼・隻腕・隻脚の魔術師 書籍版
  "extra-3": "", // 剣と魔法と学歴社会 書籍版
  "extra-4": ""  // 魔王道 コミックス版
};

const MOOD_RECOMMENDATIONS = {
  epic: {
    label: "📖 積み上げ＆伏線回収の極みを味わいたいあなたへ",
    picks: [
      {
        id: "work-1",
        title: "1位：本好きの下剋上",
        reason: "約568万文字・完結済み。病弱な少女が知恵と交渉で世界を動かす、管理人不動の1位。",
        url: "https://ncode.syosetu.com/n4830bu/"
      },
      {
        id: "work-8",
        title: "8位：白の平民魔法使い",
        reason: "約401万文字。身分差を学びと工夫で覆していく王道の魔法学院ファンタジー。",
        url: "https://ncode.syosetu.com/n7138fg/"
      }
    ]
  },
  gritty: {
    label: "⚔️ 硬派な戦闘・訓練・死闘に燃えたいあなたへ",
    picks: [
      {
        id: "work-2",
        title: "2位：狼は眠らない",
        reason: "約181万文字・完結済み。経験と観察と剣で迷宮に挑む、命懸けの硬派冒険譚。",
        url: "https://ncode.syosetu.com/n3930eh/"
      },
      {
        id: "work-4",
        title: "4位：ですペア（5部作）",
        reason: "約623万文字・5部作完結。訓練・考察・工夫で劣等生が這い上がる選定基準ど真ん中。",
        url: "https://ncode.syosetu.com/n1038hu/"
      }
    ]
  },
  dark: {
    label: "🕯️ ダーク・反逆・重厚サバイバルが好きなあなたへ",
    picks: [
      {
        id: "work-3",
        title: "3位：月花の少女アスラ",
        reason: "約153万文字・完結済み。弱いとされる魔法で最強の傭兵団を築くダーク戦争譚。",
        url: "https://ncode.syosetu.com/n6938fe/"
      },
      {
        id: "work-7",
        title: "7位：呪術師は勇者になれない（第一部完結）",
        reason: "約397万文字。戦えない天職『呪術師』で生き延びる、重厚なクラス転移サバイバル。",
        url: "https://ncode.syosetu.com/n1132dk/"
      },
      {
        id: "work-9",
        title: "9位：かみがみ〜最も弱き反逆者〜",
        reason: "約196万文字・本編完結。最弱の魔物コボルトと落ちぶれた女神による勇者への反逆。",
        url: "https://ncode.syosetu.com/n5991bu/"
      }
    ]
  },
  modern: {
    label: "⚡ 現代異能・超能力バトルに浸りたいあなたへ",
    picks: [
      {
        id: "work-5",
        title: "5位：ポンコツ魔術師の凶運",
        reason: "約591万文字・全1,515話完結。厄介な「凶運」に振り回されながら生き抜く超大作。",
        url: "https://ncode.syosetu.com/n5477cp/"
      },
      {
        id: "work-6",
        title: "6位：REVIVE！ 〜迎坂黄泉路の超能力戦線〜",
        reason: "約235万文字・完結済み。痛みも恐怖も消えない「不死身」で抗うダーク超能力戦線。",
        url: "https://ncode.syosetu.com/n8760ck/"
      }
    ]
  },
  light: {
    label: "🧭 まずは軽めにサクッと入門したいあなたへ",
    picks: [
      {
        id: "work-10",
        title: "10位：冒険家になろう！ スキルボードでダンジョン攻略",
        reason: "全166話・約82万文字・WEB版完結。10作品の中で一番読みやすい現代ダンジョン入門作。",
        url: "https://ncode.syosetu.com/n8618ef/"
      }
    ]
  }
};

(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "narou_guide_theme_v1",
    font: "narou_guide_font_v1",
    saved: "narou_guide_saved_v1"
  };

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message, duration = 3000) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), duration);
  }

  /* ---------- Theme Toggle ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch (_) {}
  }
  const savedTheme = (() => {
    try { return localStorage.getItem(STORAGE_KEYS.theme); } catch (_) { return null; }
  })();
  const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "ダークモードに切り替えました" : "ライトモードに切り替えました", 2000);
    });
  }

  /* ---------- Font Size Cycle ---------- */
  const fontBtn = document.getElementById("fontSizeBtn");
  const FONT_MODES = [
    { key: "md", label: "文字サイズ：標準" },
    { key: "lg", label: "文字サイズ：大きめ" },
    { key: "sm", label: "文字サイズ：コンパクト" }
  ];
  let currentFontIdx = 0;
  try {
    const savedFont = localStorage.getItem(STORAGE_KEYS.font);
    const idx = FONT_MODES.findIndex((m) => m.key === savedFont);
    if (idx >= 0) currentFontIdx = idx;
  } catch (_) {}
  root.setAttribute("data-font", FONT_MODES[currentFontIdx].key);

  if (fontBtn) {
    fontBtn.addEventListener("click", () => {
      currentFontIdx = (currentFontIdx + 1) % FONT_MODES.length;
      const mode = FONT_MODES[currentFontIdx];
      root.setAttribute("data-font", mode.key);
      try { localStorage.setItem(STORAGE_KEYS.font, mode.key); } catch (_) {}
      showToast(mode.label, 1800);
    });
  }

  /* ---------- Reading Progress & Back-to-Top ---------- */
  const progressBar = document.getElementById("progressBar");
  const backTopBtn = document.getElementById("backTopBtn");
  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${ratio}%`;
    if (backTopBtn) backTopBtn.hidden = scrollTop < 520;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Desktop Sidebar Scroll Spy ---------- */
  const spyLinks = Array.from(document.querySelectorAll("[data-spy]"));
  if (spyLinks.length && "IntersectionObserver" in window) {
    const linkMap = new Map(spyLinks.map((a) => [a.getAttribute("data-spy"), a]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            spyLinks.forEach((a) => a.classList.remove("is-current"));
            const active = linkMap.get(entry.target.id);
            if (active) active.classList.add("is-current");
          }
        });
      },
      { rootMargin: "-22% 0px -65% 0px", threshold: 0 }
    );
    linkMap.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ---------- 3-Second Mood Picker ---------- */
  const moodBtns = Array.from(document.querySelectorAll(".mood-btn"));
  const pickerResult = document.getElementById("pickerResult");
  moodBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mood = btn.getAttribute("data-mood");
      const data = MOOD_RECOMMENDATIONS[mood];
      if (!data || !pickerResult) return;

      moodBtns.forEach((b) => b.classList.toggle("is-selected", b === btn));

      pickerResult.hidden = false;
      pickerResult.innerHTML = `
        <div class="picker-result-label">${data.label}</div>
        <div class="picker-picks">
          ${data.picks
            .map(
              (p) => `
            <div class="picker-pick">
              <div>
                <div class="picker-pick-title">${p.title}</div>
                <div class="picker-pick-reason">${p.reason}</div>
              </div>
              <div class="picker-pick-actions">
                <a class="btn btn-ghost btn-sm" href="#${p.id}">紹介を読む</a>
                <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener noreferrer">なろうへ</a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    });
  });

  /* ---------- Top 10 Filter, Search & Sort ---------- */
  const top10List = document.getElementById("top10List");
  const top10Cards = top10List ? Array.from(top10List.querySelectorAll(".work-card")) : [];
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const filterChips = Array.from(document.querySelectorAll(".filter-chips .chip"));
  const filterStatus = document.getElementById("filterStatus");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  let activeFilter = "all";

  function updateTop10View() {
    if (!top10List) return;
    const query = (searchInput?.value || "").trim().toLowerCase();
    const sortBy = sortSelect?.value || "rank";

    const sorted = [...top10Cards].sort((a, b) => {
      const rankA = Number(a.dataset.rank || 0);
      const rankB = Number(b.dataset.rank || 0);
      const charsA = Number(a.dataset.chars || 0);
      const charsB = Number(b.dataset.chars || 0);
      const epA = Number(a.dataset.episodes || 0);
      const epB = Number(b.dataset.episodes || 0);

      if (sortBy === "chars-desc") return charsB - charsA;
      if (sortBy === "chars-asc") return charsA - charsB;
      if (sortBy === "episodes-asc") return epA - epB;
      return rankA - rankB;
    });

    let visibleCount = 0;
    sorted.forEach((card) => {
      top10List.appendChild(card);
      const tags = (card.dataset.tags || "").split(" ");
      const matchesFilter = activeFilter === "all" || tags.includes(activeFilter);
      const text = card.textContent.toLowerCase();
      const matchesQuery = !query || text.includes(query);
      const show = matchesFilter && matchesQuery;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (filterStatus) {
      if (activeFilter === "all" && !query && sortBy === "rank") {
        filterStatus.textContent = "";
      } else {
        filterStatus.textContent = `10作品中 ${visibleCount} 作品を表示中`;
      }
    }
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      updateTop10View();
    });
  });

  if (searchInput) searchInput.addEventListener("input", updateTop10View);
  if (sortSelect) sortSelect.addEventListener("change", updateTop10View);
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      activeFilter = "all";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "rank";
      filterChips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "all"));
      updateTop10View();
    });
  }

  /* ---------- Saved / Bookmark List (localStorage) ---------- */
  const allWorkCards = Array.from(document.querySelectorAll(".work-card"));
  const workMetaMap = new Map(
    allWorkCards.map((card) => {
      const link = card.querySelector(".actions a.btn-primary");
      return [
        card.dataset.id,
        {
          id: card.dataset.id,
          title: card.dataset.title || card.querySelector("h3")?.textContent.trim() || "",
          author: card.dataset.author || "",
          url: link ? link.href : "#"
        }
      ];
    })
  );

  function loadSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]");
      return Array.isArray(parsed) ? parsed.filter((id) => workMetaMap.has(id)) : [];
    } catch (_) {
      return [];
    }
  }
  let savedIds = loadSaved();

  const savedCountEl = document.getElementById("savedCount");
  const mobileSavedCountEl = document.getElementById("mobileSavedCount");
  const savedListBody = document.getElementById("savedListBody");
  const savedDrawer = document.getElementById("savedDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  function persistSaved() {
    try { localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds)); } catch (_) {}
  }

  function renderSavedUI() {
    const count = savedIds.length;
    if (savedCountEl) {
      savedCountEl.textContent = String(count);
      savedCountEl.hidden = count === 0;
    }
    if (mobileSavedCountEl) {
      mobileSavedCountEl.textContent = String(count);
      mobileSavedCountEl.hidden = count === 0;
    }

    document.querySelectorAll("[data-save]").forEach((btn) => {
      const id = btn.getAttribute("data-save");
      const active = savedIds.includes(id);
      btn.setAttribute("aria-pressed", String(active));
      const label = btn.querySelector("span");
      if (label) label.textContent = active ? "保存済み" : "保存";
    });

    if (!savedListBody) return;
    if (count === 0) {
      savedListBody.innerHTML = `<div class="drawer-empty">まだ保存された作品がありません。<br>気になる作品の「保存」ボタンをタップしてキープできます。</div>`;
      return;
    }
    savedListBody.innerHTML = savedIds
      .map((id) => {
        const item = workMetaMap.get(id);
        if (!item) return "";
        return `
          <div class="saved-item">
            <div class="saved-item-title">${item.title}</div>
            <div class="saved-item-author">${item.author}</div>
            <div class="saved-item-actions">
              <a class="btn btn-primary btn-sm" href="${item.url}" target="_blank" rel="noopener noreferrer">なろうで読む</a>
              <a class="btn btn-ghost btn-sm" href="#${item.id}" data-jump-close>紹介を見る</a>
              <button class="btn btn-subtle btn-sm" type="button" data-remove-saved="${item.id}">外す</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openDrawer() {
    if (!savedDrawer || !drawerBackdrop) return;
    drawerBackdrop.hidden = false;
    savedDrawer.classList.add("is-open");
    savedDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (!savedDrawer || !drawerBackdrop) return;
    savedDrawer.classList.remove("is-open");
    savedDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-save]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-save");
      const meta = workMetaMap.get(id);
      if (savedIds.includes(id)) {
        savedIds = savedIds.filter((x) => x !== id);
        showToast(`「${meta?.title || "作品"}」を保存から外しました`, 2000);
      } else {
        savedIds.push(id);
        showToast(`「${meta?.title || "作品"}」を気になるリストに保存しました`, 2200);
      }
      persistSaved();
      renderSavedUI();
    });
  });

  if (savedListBody) {
    savedListBody.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-saved]");
      if (removeBtn) {
        const id = removeBtn.getAttribute("data-remove-saved");
        savedIds = savedIds.filter((x) => x !== id);
        persistSaved();
        renderSavedUI();
        return;
      }
      if (e.target.closest("[data-jump-close]")) {
        closeDrawer();
      }
    });
  }

  document.getElementById("openSavedBtn")?.addEventListener("click", openDrawer);
  document.getElementById("mobileSavedBtn")?.addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn")?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);
  document.getElementById("clearSavedBtn")?.addEventListener("click", () => {
    if (!savedIds.length) return;
    savedIds = [];
    persistSaved();
    renderSavedUI();
    showToast("気になるリストをクリアしました", 2000);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && savedDrawer?.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  renderSavedUI();

  /* ---------- Affiliate Buttons ---------- */
  document.querySelectorAll("[data-affiliate-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-affiliate-key");
      const label = btn.getAttribute("data-affiliate-label") || "書籍版";
      const realUrl = AFFILIATE_LINKS[key];
      if (realUrl) {
        window.open(realUrl, "_blank", "noopener,noreferrer");
      } else {
        showToast(
          `【PR】「${label}」はアフィリエイトリンク差し替え枠です。app.js の AFFILIATE_LINKS に実リンクを設定してください。`,
          3600
        );
      }
    });
  });

  /* ---------- Share Features ---------- */
  async function shareContent({ title, text, url }) {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      showToast("シェア用の紹介文とURLをコピーしました！", 2400);
    } catch (_) {
      showToast("URLをコピーできませんでした。アドレスバーから共有してください。", 2600);
    }
  }

  const pageUrl = () => window.location.href.split("#")[0];

  document.getElementById("shareSiteBtn")?.addEventListener("click", () => {
    shareContent({
      title: document.title,
      text: "チートなしで面白い！なろう完結作品紹介｜まず押したい10作品",
      url: pageUrl()
    });
  });

  document.getElementById("shareXBtn")?.addEventListener("click", () => {
    const text = encodeURIComponent(
      "チートなしで努力・工夫で勝ち上がる！なろう完結作品紹介｜まず押したい10作品＋更新待ち4選 #小説家になろう"
    );
    const url = encodeURIComponent(pageUrl());
    window.open(`https://x.com/intent/tweet?text=${text}&url=${url}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyUrlBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      showToast("サイトのURLをコピーしました！", 2200);
    } catch (_) {
      showToast("コピーできませんでした。アドレスバーのURLをご利用ください。", 2400);
    }
  });

  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-share");
      const meta = workMetaMap.get(id);
      if (!meta) return;
      shareContent({
        title: `${meta.title}｜なろう完結作品紹介`,
        text: `『${meta.title}』（${meta.author}）— なろう完結作品紹介より`,
        url: `${pageUrl()}#${id}`
      });
    });
  });
})();
