(function () {
  var root = document.documentElement;
  root.classList.add("mobile-studio-ui");

  var THEME_KEY = "wm_mobile_theme";
  var isTauriRuntime = Boolean(window.__TAURI_INTERNALS__ || window.__TAURI__);
  if (isTauriRuntime) {
    root.classList.add("tauri-mobile-app");
  }

  var SVG_SUN = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var SVG_MOON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var SVG_MORE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>';
  var SVG_EXPORT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
  var SVG_LAYERS = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>';
  var SVG_EFFECT = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>';
  var SVG_SLIDERS = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>';

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
    } catch (_) {
      return "dark";
    }
  }

  function applyTheme(theme) {
    var isLight = theme === "light";
    root.classList.toggle("theme-light", isLight);
    try {
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    } catch (_) {}

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isLight ? "#F3F5FA" : "#0A0D14");
    }

    var themeBtn = document.getElementById("mBtnTheme");
    if (themeBtn) {
      themeBtn.innerHTML = isLight ? SVG_MOON : SVG_SUN;
      themeBtn.title = isLight ? "切换为暗色模式" : "切换为亮色模式";
      themeBtn.setAttribute("aria-label", themeBtn.title);
    }
  }

  function toggleTheme() {
    var next = root.classList.contains("theme-light") ? "dark" : "light";
    applyTheme(next);
  }

  // Apply saved theme immediately before paint
  applyTheme(getSavedTheme());

  function hideOfflineButtons() {
    if (!isTauriRuntime) return;
    ["btnOffline", "btnOffline2", "btnOfflineTopCard", "btnInstallPwaTop"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }

  function notifyToast(message) {
    try {
      if (typeof window.showToast === "function") {
        window.showToast(message);
      }
    } catch (_) {}
  }

  function triggerById(id) {
    var el = document.getElementById(id);
    if (el && typeof el.click === "function") {
      el.click();
    }
  }

  function closeAllMobileSheets() {
    ["mExportSheet", "mMoreSheet"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("show");
    });
  }

  function openMobileSheet(id) {
    closeAllMobileSheets();
    var el = document.getElementById(id);
    if (el) el.classList.add("show");
  }

  function buildMobileSheets() {
    if (!document.getElementById("mExportSheet")) {
      var expMask = document.createElement("div");
      expMask.id = "mExportSheet";
      expMask.className = "m-sheet-mask";
      expMask.innerHTML =
        '<div class="m-sheet-card" role="dialog" aria-label="导出作品">' +
        '  <div class="m-sheet-grab"></div>' +
        '  <div class="m-sheet-head">' +
        '    <span class="m-sheet-title">导出成品</span>' +
        '    <button type="button" class="m-sheet-close" aria-label="关闭">✕</button>' +
        "  </div>" +
        '  <div class="m-sheet-list">' +
        '    <button type="button" class="m-sheet-row is-primary" data-m-action="export-png">' +
        '      <span class="m-sheet-row-icon">🖼️</span>' +
        '      <span class="m-sheet-row-text"><span>导出当前画面 PNG</span><span class="m-sheet-row-sub">按当前底图模式输出高清原图</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row is-mint" data-m-action="export-transparent">' +
        '      <span class="m-sheet-row-icon">✨</span>' +
        '      <span class="m-sheet-row-text"><span>仅导出透明底图案</span><span class="m-sheet-row-sub">去除底图，保留光学与水印透明图层</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row" data-m-action="export-batch">' +
        '      <span class="m-sheet-row-icon">📦</span>' +
        '      <span class="m-sheet-row-text"><span>批量套底图导出</span><span class="m-sheet-row-sub">同一套水印效果批量套用到多张图片</span></span>' +
        "    </button>" +
        "  </div>" +
        "</div>";
      expMask.addEventListener("click", function (e) {
        if (e.target === expMask || e.target.closest(".m-sheet-close")) {
          closeAllMobileSheets();
          return;
        }
        var row = e.target.closest("[data-m-action]");
        if (!row) return;
        var act = row.getAttribute("data-m-action");
        closeAllMobileSheets();
        if (act === "export-png") triggerById("btnExportPNG");
        else if (act === "export-transparent") triggerById("btnExportTransparent");
        else if (act === "export-batch") triggerById("btnOpenBatchShortcut");
      });
      document.body.appendChild(expMask);
    }

    if (!document.getElementById("mMoreSheet")) {
      var moreMask = document.createElement("div");
      moreMask.id = "mMoreSheet";
      moreMask.className = "m-sheet-mask";
      moreMask.innerHTML =
        '<div class="m-sheet-card" role="dialog" aria-label="更多功能">' +
        '  <div class="m-sheet-grab"></div>' +
        '  <div class="m-sheet-head">' +
        '    <span class="m-sheet-title">更多功能</span>' +
        '    <button type="button" class="m-sheet-close" aria-label="关闭">✕</button>' +
        "  </div>" +
        '  <div class="m-sheet-list">' +
        '    <button type="button" class="m-sheet-row" data-m-action="guide">' +
        '      <span class="m-sheet-row-icon">❔</span>' +
        '      <span class="m-sheet-row-text"><span>新手使用说明</span><span class="m-sheet-row-sub">快速上手多图层、套索与光学滤镜</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row" data-m-action="changelog">' +
        '      <span class="m-sheet-row-icon">📋</span>' +
        '      <span class="m-sheet-row-text"><span>版本更新记录</span><span class="m-sheet-row-sub">查看最新滤镜与功能更新日志</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row" data-m-action="about">' +
        '      <span class="m-sheet-row-icon">🛡️</span>' +
        '      <span class="m-sheet-row-text"><span>关于与声明</span><span class="m-sheet-row-sub">100% 纯本地离线计算 · 隐私保护</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row" data-m-action="demo">' +
        '      <span class="m-sheet-row-icon">🪄</span>' +
        '      <span class="m-sheet-row-text"><span>载入示例水印</span><span class="m-sheet-row-sub">重置画布并载入默认示例字素</span></span>' +
        "    </button>" +
        '    <button type="button" class="m-sheet-row" data-m-action="theme">' +
        '      <span class="m-sheet-row-icon">🌓</span>' +
        '      <span class="m-sheet-row-text"><span>切换亮色 / 暗色主题</span><span class="m-sheet-row-sub">自由切换现代简约明暗工作区</span></span>' +
        "    </button>" +
        "  </div>" +
        "</div>";
      moreMask.addEventListener("click", function (e) {
        if (e.target === moreMask || e.target.closest(".m-sheet-close")) {
          closeAllMobileSheets();
          return;
        }
        var row = e.target.closest("[data-m-action]");
        if (!row) return;
        var act = row.getAttribute("data-m-action");
        closeAllMobileSheets();
        if (act === "guide") triggerById("btnGuide");
        else if (act === "changelog") triggerById("btnOpenChangelog");
        else if (act === "about") triggerById("btnAboutModal");
        else if (act === "demo") triggerById("btnResetDemo");
        else if (act === "theme") toggleTheme();
      });
      document.body.appendChild(moreMask);
    }
  }

  function enhanceHeader() {
    var brand = document.querySelector("header .brand");
    if (brand && !brand.querySelector(".m-brand-icon")) {
      var icon = document.createElement("img");
      icon.src = "./icon-192.png";
      icon.alt = "水印工坊";
      icon.className = "m-brand-icon";

      var nameSpan = document.createElement("span");
      nameSpan.className = "m-brand-name";
      nameSpan.textContent = "水印工坊";

      brand.insertBefore(nameSpan, brand.firstChild);
      brand.insertBefore(icon, brand.firstChild);
    }

    var actions = document.querySelector("header .header-actions");
    if (actions && !document.getElementById("mBtnTheme")) {
      var btnTheme = document.createElement("button");
      btnTheme.type = "button";
      btnTheme.id = "mBtnTheme";
      btnTheme.className = "m-header-circle";
      btnTheme.addEventListener("click", toggleTheme);

      var btnMore = document.createElement("button");
      btnMore.type = "button";
      btnMore.id = "mBtnMore";
      btnMore.className = "m-header-circle";
      btnMore.title = "更多功能";
      btnMore.setAttribute("aria-label", "更多功能");
      btnMore.innerHTML = SVG_MORE;
      btnMore.addEventListener("click", function () {
        openMobileSheet("mMoreSheet");
      });

      var btnExport = document.createElement("button");
      btnExport.type = "button";
      btnExport.id = "mBtnExport";
      btnExport.className = "m-header-export";
      btnExport.title = "导出成品";
      btnExport.innerHTML = SVG_EXPORT + "<span>导出</span>";
      btnExport.addEventListener("click", function () {
        openMobileSheet("mExportSheet");
      });

      actions.appendChild(btnTheme);
      actions.appendChild(btnMore);
      actions.appendChild(btnExport);
      applyTheme(getSavedTheme());
    }
  }

  function syncHeaderBottomVar() {
    var header = document.querySelector("header");
    if (!header) return;
    var rect = header.getBoundingClientRect();
    if (rect && rect.bottom > 0) {
      root.style.setProperty("--m-header-bottom", Math.ceil(rect.bottom) + "px");
    }
  }

  function syncResponsiveDom() {
    var isMobile = window.innerWidth <= 900;

    // 1. Relocate aside.tool-rail inside .preview-stage on mobile, restore on desktop
    var workspace = document.querySelector(".workspace");
    var previewStage = document.querySelector(".preview-stage");
    var stageToolbar = document.querySelector(".stage-toolbar");
    var toolRail = document.querySelector("aside.tool-rail");
    if (workspace && previewStage && stageToolbar && toolRail) {
      if (isMobile) {
        if (toolRail.parentElement !== previewStage) {
          previewStage.insertBefore(toolRail, stageToolbar);
        }
      } else {
        if (toolRail.parentElement !== workspace) {
          workspace.insertBefore(toolRail, previewStage);
        }
      }
    }

    // 2. Concise mobile labels for #bgModeGroup while preserving exact data-bg behavior
    var bgGroup = document.getElementById("bgModeGroup");
    if (bgGroup) {
      var bgButtons = bgGroup.querySelectorAll(".seg-btn[data-bg]");
      var mobileBgLabels = { original: "原图", blurred: "模糊", transparent: "透明" };
      var desktopBgLabels = { original: "原底图", blurred: "模糊底图", transparent: "透明底" };
      bgButtons.forEach(function (btn) {
        var key = btn.getAttribute("data-bg");
        var targetLabel = isMobile ? mobileBgLabels[key] : desktopBgLabels[key];
        if (targetLabel && btn.textContent !== targetLabel) {
          btn.textContent = targetLabel;
        }
      });
    }

    // 3. Concise icon+label tabs on mobile
    var tabButtons = document.querySelectorAll("aside.inspector .tabs .tab-btn[data-tab]");
    var mobileTabs = {
      layers: SVG_LAYERS + "<span>图层</span>",
      effect: SVG_EFFECT + "<span>效果</span>",
      export: SVG_SLIDERS + "<span>导出</span>"
    };
    var desktopTabs = {
      layers: "图层与全屏",
      effect: "效果",
      export: "画布与导出"
    };
    tabButtons.forEach(function (btn) {
      var key = btn.getAttribute("data-tab");
      if (isMobile && mobileTabs[key]) {
        if (btn.getAttribute("data-m-mode") !== "mobile") {
          btn.innerHTML = mobileTabs[key];
          btn.setAttribute("data-m-mode", "mobile");
        }
      } else if (!isMobile && desktopTabs[key]) {
        if (btn.getAttribute("data-m-mode") !== "desktop") {
          btn.textContent = desktopTabs[key];
          btn.setAttribute("data-m-mode", "desktop");
        }
      }
    });

    syncHeaderBottomVar();
  }

  // ==================== Tauri Native File Export Hook ====================
  function getInvoke() {
    if (
      window.__TAURI__ &&
      window.__TAURI__.core &&
      typeof window.__TAURI__.core.invoke === "function"
    ) {
      return window.__TAURI__.core.invoke.bind(window.__TAURI__.core);
    }
    if (
      window.__TAURI_INTERNALS__ &&
      typeof window.__TAURI_INTERNALS__.invoke === "function"
    ) {
      return window.__TAURI_INTERNALS__.invoke.bind(window.__TAURI_INTERNALS__);
    }
    return null;
  }

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var result = typeof reader.result === "string" ? reader.result : "";
        var commaIdx = result.indexOf(",");
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = function () {
        reject(reader.error || new Error("Failed to read blob"));
      };
      reader.readAsDataURL(blob);
    });
  }

  function urlToBase64(url) {
    if (typeof url !== "string") {
      return Promise.reject(new Error("Invalid export URL"));
    }
    if (url.indexOf("data:") === 0) {
      var marker = ";base64,";
      var markerIdx = url.indexOf(marker);
      if (markerIdx >= 0) {
        return Promise.resolve(url.slice(markerIdx + marker.length));
      }
      return fetch(url)
        .then(function (res) {
          return res.blob();
        })
        .then(blobToBase64);
    }
    if (url.indexOf("blob:") === 0) {
      return fetch(url)
        .then(function (res) {
          if (!res.ok) throw new Error("Failed to fetch blob URL");
          return res.blob();
        })
        .then(blobToBase64);
    }
    return Promise.reject(new Error("Unsupported export URL scheme"));
  }

  function isInterceptableAnchor(anchor) {
    if (!anchor || anchor.tagName !== "A") return false;
    if (!anchor.hasAttribute("download")) return false;
    var href = anchor.getAttribute("href") || anchor.href || "";
    return href.indexOf("blob:") === 0 || href.indexOf("data:") === 0;
  }

  function saveExportUrl(filename, href, fallback) {
    var invoke = getInvoke();
    if (!invoke) {
      fallback();
      return;
    }

    var safeName = (filename && String(filename).trim()) || "watermark-export.png";
    urlToBase64(href)
      .then(function (dataBase64) {
        return invoke("save_export_file", {
          filename: safeName,
          dataBase64: dataBase64
        });
      })
      .then(function (savedPath) {
        notifyToast("已保存导出文件: " + savedPath);
      })
      .catch(function (err) {
        console.warn("[tauri-mobile-bridge] save_export_file failed, falling back:", err);
        fallback();
      });
  }

  function setupTauriExportInterception() {
    if (!isTauriRuntime) return;

    var bypassFallback = new WeakSet();
    var origAnchorClick = HTMLAnchorElement.prototype.click;

    HTMLAnchorElement.prototype.click = function () {
      var self = this;
      if (!bypassFallback.has(self) && isInterceptableAnchor(self)) {
        var href = self.getAttribute("href") || self.href || "";
        var filename = self.getAttribute("download") || self.download || "watermark-export.png";
        saveExportUrl(filename, href, function () {
          bypassFallback.add(self);
          try {
            origAnchorClick.call(self);
          } finally {
            bypassFallback.delete(self);
          }
        });
        return;
      }
      return origAnchorClick.apply(self, arguments);
    };

    document.addEventListener(
      "click",
      function (event) {
        var target = event.target;
        var anchor =
          target && typeof target.closest === "function"
            ? target.closest("a[download]")
            : null;
        if (!anchor || bypassFallback.has(anchor) || !isInterceptableAnchor(anchor)) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        var href = anchor.getAttribute("href") || anchor.href || "";
        var filename = anchor.getAttribute("download") || anchor.download || "watermark-export.png";
        saveExportUrl(filename, href, function () {
          bypassFallback.add(anchor);
          try {
            origAnchorClick.call(anchor);
          } finally {
            bypassFallback.delete(anchor);
          }
        });
      },
      true
    );
  }

  function hookExportModalMasks() {
    ["exportPreviewMask", "batchResultMask"].forEach(function (maskId) {
      var mask = document.getElementById(maskId);
      if (mask) {
        mask.dataset.tauriBridgeHooked = "1";
      }
    });
  }

  function suppressInitialChangelogNag() {
    var uMask = document.getElementById("updateNoticeMask");
    var userOpened = false;
    var btnCl = document.getElementById("btnOpenChangelog");
    if (btnCl) {
      btnCl.addEventListener("click", function () {
        userOpened = true;
      }, true);
    }
    try {
      localStorage.setItem("effectStudio_updateSeen_20261129_v3", "1");
    } catch (_) {}
    if (uMask) {
      [240, 320, 500].forEach(function (delay) {
        setTimeout(function () {
          if (!userOpened && uMask.classList.contains("show")) {
            uMask.classList.remove("show");
          }
        }, delay);
      });
    }
  }

  function init() {
    hideOfflineButtons();
    suppressInitialChangelogNag();
    buildMobileSheets();
    enhanceHeader();
    hookExportModalMasks();
    syncResponsiveDom();

    var header = document.querySelector("header");
    if (header && typeof ResizeObserver === "function") {
      var ro = new ResizeObserver(function () {
        syncHeaderBottomVar();
      });
      ro.observe(header);
    }

    window.addEventListener("resize", syncResponsiveDom);
    window.addEventListener("orientationchange", function () {
      setTimeout(syncResponsiveDom, 60);
    });
  }

  setupTauriExportInterception();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
