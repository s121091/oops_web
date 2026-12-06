(() => {
  'use strict';

  const COURSE_NOTES = [
    {
      file: 'lecture-03.html',
      group: '核心講座 · Lectures',
      badge: 'L03',
      shortTitle: 'Lecture 02/03 · 人類資訊處理',
      desc: '記憶系統、HIP 模型與問題空間'
    },
    {
      file: 'lecture-04.html',
      group: '核心講座 · Lectures',
      badge: 'L04',
      shortTitle: "Lecture 04 · 表徵與 Fitts' Law",
      desc: '問題表徵、運動輸出與反應時間'
    },
    {
      file: 'lecture-05.html',
      group: '核心講座 · Lectures',
      badge: 'L05',
      shortTitle: 'Lecture 05 · 視覺感知與圖形',
      desc: '視角定律、3D 視覺與格式塔原則'
    },
    {
      file: 'lecture-06.html',
      group: '核心講座 · Lectures',
      badge: 'L06',
      shortTitle: 'Lecture 06 · 閱讀與版面排版',
      desc: '眼動閱讀、語義啟動與 CRAP 原則'
    },
    {
      file: 'lecture-07.html',
      group: '核心講座 · Lectures',
      badge: 'L07',
      shortTitle: 'Lecture 07 · 對話設計與 NLP',
      desc: 'STN 狀態機、UML 與自然語言處理'
    },
    {
      file: 'tutorial.html',
      group: '實戰導修 · Tutorials',
      badge: 'TUT',
      shortTitle: 'Tutorial 精華 (Weeks 1–8)',
      desc: 'PACT、Design Thinking 與 FSM 考點'
    },
    {
      file: 'last-minute.html',
      group: '考前衝刺 · Exam Sprint',
      badge: 'S1',
      shortTitle: 'Last Minute 視覺衝刺',
      desc: '錯題急救卡與考前互動刷題'
    },
    {
      file: 'ultimate-notes.html',
      group: '考前衝刺 · Exam Sprint',
      badge: 'S2',
      shortTitle: 'Ultimate 一頁通速查筆記',
      desc: 'Week 1–7 全文搜尋極速總覽'
    }
  ];

  const storageGet = (key, fallback = '') => {
    try {
      const val = window.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_) {
      return fallback;
    }
  };

  const storageSet = (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {}
  };

  const getCurrentFile = () => {
    const attr = document.body.getAttribute('data-hci-page');
    if (attr) return attr;
    const parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'lecture-03.html';
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const buildCourseNavElement = (currentFile, onLinkClick) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'hci-side-group';

    const heading = document.createElement('h2');
    heading.className = 'hci-side-heading';
    heading.textContent = 'COMP3423 課程章節';
    wrapper.appendChild(heading);

    const hubLink = document.createElement('a');
    hubLink.className = 'hci-course-link';
    hubLink.href = './index.html';
    hubLink.innerHTML = '<span class="hci-course-badge">ALL</span><span>全部筆記總覽</span>';
    if (onLinkClick) hubLink.addEventListener('click', onLinkClick);
    wrapper.appendChild(hubLink);

    let lastGroup = '';
    let currentList = null;

    COURSE_NOTES.forEach((note) => {
      if (note.group !== lastGroup) {
        lastGroup = note.group;
        const sub = document.createElement('div');
        sub.className = 'hci-side-subhead';
        sub.textContent = note.group;
        wrapper.appendChild(sub);

        currentList = document.createElement('ul');
        currentList.className = 'hci-course-list';
        wrapper.appendChild(currentList);
      }

      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'hci-course-link';
      a.href = './' + note.file;
      if (note.file === currentFile) {
        a.setAttribute('aria-current', 'page');
      }
      a.innerHTML = `<span class="hci-course-badge">${escapeHtml(note.badge)}</span><span>${escapeHtml(note.shortTitle)}</span>`;
      if (onLinkClick) {
        a.addEventListener('click', onLinkClick);
      }
      li.appendChild(a);
      currentList.appendChild(li);
    });

    return wrapper;
  };

  const wrapTables = (root) => {
    if (!root) return;
    root.querySelectorAll('table').forEach((table) => {
      if (table.closest('.table-scroll-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  };

  const appendChapterPagination = (mainEl, currentIndex) => {
    if (!mainEl || currentIndex < 0) return;
    if (mainEl.querySelector('.hci-chapter-nav')) return;

    const prevNote = currentIndex > 0 ? COURSE_NOTES[currentIndex - 1] : null;
    const nextNote = currentIndex < COURSE_NOTES.length - 1 ? COURSE_NOTES[currentIndex + 1] : null;

    const nav = document.createElement('nav');
    nav.className = 'hci-chapter-nav';
    nav.setAttribute('aria-label', '章節上下篇切換');

    if (prevNote) {
      const prevCard = document.createElement('a');
      prevCard.className = 'hci-chapter-card';
      prevCard.href = './' + prevNote.file;
      prevCard.innerHTML = `<span class="hci-chapter-dir">← 上一章</span><span class="hci-chapter-title">${escapeHtml(prevNote.shortTitle)}</span>`;
      nav.appendChild(prevCard);
    } else {
      const spacer = document.createElement('span');
      spacer.className = 'hci-chapter-spacer';
      nav.appendChild(spacer);
    }

    if (nextNote) {
      const nextCard = document.createElement('a');
      nextCard.className = 'hci-chapter-card is-next';
      nextCard.href = './' + nextNote.file;
      nextCard.innerHTML = `<span class="hci-chapter-dir">下一章 →</span><span class="hci-chapter-title">${escapeHtml(nextNote.shortTitle)}</span>`;
      nav.appendChild(nextCard);
    } else {
      const hubCard = document.createElement('a');
      hubCard.className = 'hci-chapter-card is-next';
      hubCard.href = './index.html';
      hubCard.innerHTML = `<span class="hci-chapter-dir">完成全部筆記 →</span><span class="hci-chapter-title">返回 HCI 課程目錄</span>`;
      nav.appendChild(hubCard);
    }

    mainEl.appendChild(nav);
  };

  const createMobileHeader = (onClose) => {
    const head = document.createElement('div');
    head.className = 'hci-sidebar-mobile-head';
    head.innerHTML = `<span class="hci-sidebar-mobile-title">課程與章節目錄</span>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hci-sidebar-close';
    btn.setAttribute('aria-label', '關閉目錄抽屜');
    btn.textContent = '×';
    btn.addEventListener('click', onClose);
    head.appendChild(btn);
    return head;
  };

  const initReader = () => {
    if (!document.body.classList.contains('hci-reader-page')) return;

    const currentFile = getCurrentFile();
    const currentIndex = COURSE_NOTES.findIndex((n) => n.file === currentFile);
    const currentMeta = COURSE_NOTES[currentIndex] || { shortTitle: document.title || 'HCI 筆記' };

    // 1. Upgrade Topbar
    const existingNav = document.querySelector('nav.hci-back-nav');
    const topbar = existingNav || document.createElement('nav');
    topbar.className = 'hci-topbar';
    topbar.setAttribute('aria-label', '閱讀導航列');
    topbar.innerHTML = `
      <div class="hci-topbar-left">
        <button type="button" class="hci-drawer-toggle" aria-expanded="false" aria-controls="hciSidebar">
          <span aria-hidden="true">☰</span><span>目錄</span>
        </button>
        <div class="hci-breadcrumbs">
          <a href="../../index.html" class="hci-crumb-brand">oops</a>
          <span class="hci-crumb-sep" aria-hidden="true">/</span>
          <a href="./index.html">HCI 筆記</a>
          <span class="hci-crumb-sep" aria-hidden="true">/</span>
          <span class="hci-crumb-current">${escapeHtml(currentMeta.shortTitle)}</span>
        </div>
      </div>
      <div class="hci-topbar-actions">
        <div class="hci-tool-group" role="group" aria-label="字體大小調整">
          <button type="button" class="hci-tool-btn" data-font="sm" aria-pressed="false" title="縮小閱讀字體">A-</button>
          <button type="button" class="hci-tool-btn" data-font="md" aria-pressed="true" title="標準閱讀字體">標準</button>
          <button type="button" class="hci-tool-btn" data-font="lg" aria-pressed="false" title="放大閱讀字體">A+</button>
        </div>
        <button type="button" class="hci-tool-btn hci-width-btn" id="hciWidthToggle" aria-pressed="false" title="切換寬版閱讀欄">寬版</button>
        <a href="./index.html" class="hci-hub-link">全部章節</a>
      </div>
      <div class="hci-progress-bar" aria-hidden="true"><div class="hci-progress-fill" id="hciProgressFill"></div></div>
    `;
    if (!existingNav) {
      document.body.insertBefore(topbar, document.body.firstChild);
    }

    const progressFill = topbar.querySelector('#hciProgressFill');
    function updateReadingProgress() {
      if (!progressFill) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 20) {
        progressFill.style.width = '100%';
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      progressFill.style.width = pct.toFixed(1) + '%';
    }

    // 2. Apply & Persist Font Size and Width Preferences
    const applyFontScale = (scale) => {
      const valid = ['sm', 'md', 'lg'].includes(scale) ? scale : 'md';
      document.body.classList.remove('hci-font-sm', 'hci-font-lg');
      if (valid === 'sm') document.body.classList.add('hci-font-sm');
      if (valid === 'lg') document.body.classList.add('hci-font-lg');
      topbar.querySelectorAll('[data-font]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-font') === valid));
      });
      storageSet('hci-font-scale', valid);
    };

    const widthBtn = topbar.querySelector('#hciWidthToggle');
    const applyWideMode = (isWide) => {
      document.body.classList.toggle('hci-wide', Boolean(isWide));
      if (widthBtn) {
        widthBtn.setAttribute('aria-pressed', String(Boolean(isWide)));
        widthBtn.textContent = isWide ? '標準寬度' : '寬版';
      }
      storageSet('hci-wide-mode', isWide ? '1' : '0');
    };

    applyFontScale(storageGet('hci-font-scale', 'md'));
    applyWideMode(storageGet('hci-wide-mode', '0') === '1');

    topbar.querySelectorAll('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => applyFontScale(btn.getAttribute('data-font')));
    });

    if (widthBtn) {
      widthBtn.addEventListener('click', () => {
        applyWideMode(!document.body.classList.contains('hci-wide'));
      });
    }

    // 3. Build Shell & Sidebar (Supports both Ultimate Cheat Sheet and Tabbed Notes)
    const drawerBtn = topbar.querySelector('.hci-drawer-toggle');
    const scrim = document.createElement('div');
    scrim.className = 'hci-scrim';

    let sidebarEl = null;
    const setDrawerOpen = (open) => {
      if (!sidebarEl) return;
      sidebarEl.classList.toggle('is-open', open);
      scrim.classList.toggle('is-open', open);
      if (drawerBtn) drawerBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    const closeDrawer = () => setDrawerOpen(false);
    if (drawerBtn) {
      drawerBtn.addEventListener('click', () => {
        const isOpen = sidebarEl && sidebarEl.classList.contains('is-open');
        setDrawerOpen(!isOpen);
      });
    }
    scrim.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebarEl && sidebarEl.classList.contains('is-open')) {
        closeDrawer();
        if (drawerBtn) drawerBtn.focus();
      }
    });

    const existingLayout = document.querySelector('.layout');
    const isUltimate = Boolean(existingLayout && existingLayout.querySelector('.sidebar'));

    let mainEl = null;

    if (isUltimate) {
      existingLayout.classList.add('hci-shell');
      sidebarEl = existingLayout.querySelector('.sidebar');
      sidebarEl.classList.add('hci-sidebar');
      sidebarEl.id = 'hciSidebar';
      sidebarEl.setAttribute('aria-label', '筆記章節與全文目錄');

      mainEl = existingLayout.querySelector('#docContent, main');
      if (mainEl) mainEl.classList.add('hci-main-col');

      sidebarEl.insertBefore(createMobileHeader(closeDrawer), sidebarEl.firstChild);
      existingLayout.insertBefore(scrim, sidebarEl.nextSibling);

      // Search match count indicator
      const searchBox = sidebarEl.querySelector('.search-box');
      const countBadge = document.createElement('div');
      countBadge.className = 'hci-search-count';
      if (searchBox) {
        searchBox.insertAdjacentElement('afterend', countBadge);
        const updateSearchCount = () => {
          const q = searchBox.value.trim();
          const sections = document.querySelectorAll('.doc-section');
          if (!q) {
            countBadge.textContent = `共 ${sections.length} 個主題區塊`;
            return;
          }
          let visible = 0;
          sections.forEach((sec) => {
            if (sec.style.display !== 'none') visible += 1;
          });
          countBadge.textContent = `符合「${q}」的區塊：${visible} / ${sections.length}`;
        };
        searchBox.addEventListener('input', updateSearchCount);
        updateSearchCount();
      }

      // Close mobile drawer when TOC link clicked
      const tocLinks = Array.from(sidebarEl.querySelectorAll('.toc-link'));
      tocLinks.forEach((link) => {
        link.addEventListener('click', () => {
          closeDrawer();
        });
      });

      // Scroll-spy for Ultimate Notes TOC
      const docSections = Array.from(document.querySelectorAll('.doc-section[id]'));
      if (docSections.length && tocLinks.length) {
        const setActiveToc = (id) => {
          tocLinks.forEach((lnk) => {
            lnk.classList.toggle('is-active', lnk.getAttribute('href') === '#' + id);
          });
        };
        const updateTocSpy = () => {
          const offset = 110;
          let activeId = docSections[0].id;
          for (const sec of docSections) {
            if (sec.style.display === 'none') continue;
            const rect = sec.getBoundingClientRect();
            if (rect.top <= offset) activeId = sec.id;
          }
          setActiveToc(activeId);
        };
        window.addEventListener('scroll', updateTocSpy, { passive: true });
        updateTocSpy();
      }

      // Append cross-note course navigation
      sidebarEl.appendChild(buildCourseNavElement(currentFile, closeDrawer));
    } else {
      // Standard 7 Tabbed Study Notes
      const shell = document.createElement('div');
      shell.className = 'hci-shell';

      sidebarEl = document.createElement('aside');
      sidebarEl.className = 'hci-sidebar';
      sidebarEl.id = 'hciSidebar';
      sidebarEl.setAttribute('aria-label', '筆記大綱與課程章節');
      sidebarEl.appendChild(createMobileHeader(closeDrawer));

      const mainCol = document.createElement('div');
      mainCol.className = 'hci-main-col';

      // Move all visible structural nodes into .hci-main-col (leaving <script> nodes in place)
      const nodesToMove = [];
      let cursor = topbar.nextSibling;
      while (cursor) {
        const next = cursor.nextSibling;
        if (cursor.nodeType === Node.ELEMENT_NODE && cursor.tagName !== 'SCRIPT') {
          nodesToMove.push(cursor);
        }
        cursor = next;
      }

      topbar.insertAdjacentElement('afterend', shell);
      shell.appendChild(sidebarEl);
      shell.appendChild(scrim);
      shell.appendChild(mainCol);

      nodesToMove.forEach((node) => mainCol.appendChild(node));
      mainEl = mainCol.querySelector('main') || mainCol;

      // Mirror in-page tabs into sidebar "本章大綱" + mobile dropdown + bottom stepper
      const realTabs = Array.from(mainCol.querySelectorAll('.nav-btn, .tab-btn'));
      if (realTabs.length) {
        document.body.classList.add('hci-has-outline');

        const outlineGroup = document.createElement('div');
        outlineGroup.className = 'hci-side-group';
        const h2 = document.createElement('h2');
        h2.className = 'hci-side-heading';
        h2.textContent = '本章單元大綱';
        outlineGroup.appendChild(h2);

        const list = document.createElement('ul');
        list.className = 'hci-outline-list';

        const scrollToUnitTop = () => {
          if (window.scrollY > 180) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        };

        const selectUnitIndex = (idx) => {
          if (idx < 0 || idx >= realTabs.length) return;
          realTabs[idx].click();
          closeDrawer();
          scrollToUnitTop();
        };

        const outlineButtons = realTabs.map((realBtn, idx) => {
          const li = document.createElement('li');
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'hci-outline-btn';
          if (realBtn.classList.contains('active')) {
            btn.classList.add('is-active');
          }
          btn.textContent = realBtn.textContent.trim();
          btn.addEventListener('click', () => selectUnitIndex(idx));
          li.appendChild(btn);
          list.appendChild(li);
          return { realBtn, sideBtn: btn };
        });

        outlineGroup.appendChild(list);
        sidebarEl.appendChild(outlineGroup);

        // Mobile / Tablet Compact Unit Switcher Bar (replaces awkward wrapped pill menu)
        const unitBar = document.createElement('div');
        unitBar.className = 'hci-unit-bar';
        unitBar.innerHTML = `
          <button type="button" class="hci-unit-arrow" data-unit-dir="-1" aria-label="上一單元">‹</button>
          <div class="hci-unit-picker">
            <button type="button" class="hci-unit-trigger" aria-haspopup="true" aria-expanded="false">
              <span class="hci-unit-trigger-main">
                <span class="hci-unit-count">1 / ${realTabs.length}</span>
                <span class="hci-unit-trigger-label"></span>
              </span>
              <span aria-hidden="true">▾</span>
            </button>
            <div class="hci-unit-menu" role="menu"></div>
          </div>
          <button type="button" class="hci-unit-arrow" data-unit-dir="1" aria-label="下一單元">›</button>
        `;

        const unitMenu = unitBar.querySelector('.hci-unit-menu');
        const unitTrigger = unitBar.querySelector('.hci-unit-trigger');
        const unitCountEl = unitBar.querySelector('.hci-unit-count');
        const unitLabelEl = unitBar.querySelector('.hci-unit-trigger-label');
        const prevUnitBtn = unitBar.querySelector('[data-unit-dir="-1"]');
        const nextUnitBtn = unitBar.querySelector('[data-unit-dir="1"]');

        const setUnitMenuOpen = (open) => {
          unitMenu.classList.toggle('is-open', open);
          unitTrigger.setAttribute('aria-expanded', String(open));
        };

        const menuOptions = realTabs.map((realBtn, idx) => {
          const opt = document.createElement('button');
          opt.type = 'button';
          opt.className = 'hci-unit-option';
          opt.setAttribute('role', 'menuitem');
          opt.textContent = realBtn.textContent.trim();
          opt.addEventListener('click', () => {
            setUnitMenuOpen(false);
            selectUnitIndex(idx);
          });
          unitMenu.appendChild(opt);
          return opt;
        });

        unitTrigger.addEventListener('click', () => {
          setUnitMenuOpen(!unitMenu.classList.contains('is-open'));
        });

        document.addEventListener('click', (e) => {
          if (!unitBar.contains(e.target)) setUnitMenuOpen(false);
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') setUnitMenuOpen(false);
        });

        // Insert unit bar at the exact position of the replaced .nav-bar/.nav-tabs
        const firstTabContainer = realTabs[0].closest('.nav-bar, .nav-tabs');
        if (firstTabContainer && firstTabContainer.parentNode) {
          firstTabContainer.parentNode.insertBefore(unitBar, firstTabContainer);
        } else if (mainEl && mainEl.parentNode === mainCol) {
          mainCol.insertBefore(unitBar, mainEl);
        } else {
          mainCol.insertBefore(unitBar, mainCol.firstChild);
        }

        // Bottom Sequential Unit Stepper inside main content
        const stepperHost = (mainEl && mainEl.querySelector('.container')) || mainEl;
        const stepper = document.createElement('div');
        stepper.className = 'hci-unit-stepper';
        const stepPrevBtn = document.createElement('button');
        stepPrevBtn.type = 'button';
        stepPrevBtn.className = 'hci-unit-step-btn';
        const stepNextBtn = document.createElement('button');
        stepNextBtn.type = 'button';
        stepNextBtn.className = 'hci-unit-step-btn is-next';
        stepper.appendChild(stepPrevBtn);
        stepper.appendChild(stepNextBtn);
        stepperHost.appendChild(stepper);

        const getActiveUnitIdx = () => {
          const idx = realTabs.findIndex((b) => b.classList.contains('active'));
          return idx >= 0 ? idx : 0;
        };

        prevUnitBtn.addEventListener('click', () => selectUnitIndex(getActiveUnitIdx() - 1));
        nextUnitBtn.addEventListener('click', () => selectUnitIndex(getActiveUnitIdx() + 1));
        stepPrevBtn.addEventListener('click', () => selectUnitIndex(getActiveUnitIdx() - 1));
        stepNextBtn.addEventListener('click', () => selectUnitIndex(getActiveUnitIdx() + 1));

        const syncAllUnitControls = () => {
          const activeIdx = getActiveUnitIdx();
          outlineButtons.forEach(({ realBtn, sideBtn }, idx) => {
            const active = idx === activeIdx;
            sideBtn.classList.toggle('is-active', active);
            menuOptions[idx].classList.toggle('is-active', active);
          });

          unitCountEl.textContent = `${activeIdx + 1} / ${realTabs.length}`;
          unitLabelEl.textContent = realTabs[activeIdx].textContent.trim();
          prevUnitBtn.disabled = activeIdx <= 0;
          nextUnitBtn.disabled = activeIdx >= realTabs.length - 1;

          if (activeIdx > 0) {
            stepPrevBtn.style.display = 'inline-flex';
            stepPrevBtn.innerHTML = `<span aria-hidden="true">←</span><span class="hci-unit-step-label">上一單元：${escapeHtml(realTabs[activeIdx - 1].textContent.trim())}</span>`;
          } else {
            stepPrevBtn.style.display = 'none';
          }

          if (activeIdx < realTabs.length - 1) {
            stepNextBtn.style.display = 'inline-flex';
            stepNextBtn.innerHTML = `<span class="hci-unit-step-label">下一單元：${escapeHtml(realTabs[activeIdx + 1].textContent.trim())}</span><span aria-hidden="true">→</span>`;
          } else {
            stepNextBtn.style.display = 'none';
          }

          updateReadingProgress();
        };

        const observer = new MutationObserver(syncAllUnitControls);
        realTabs.forEach((realBtn) => {
          observer.observe(realBtn, { attributes: true, attributeFilter: ['class'] });
          realBtn.addEventListener('click', syncAllUnitControls);
        });
        syncAllUnitControls();
      }

      sidebarEl.appendChild(buildCourseNavElement(currentFile, closeDrawer));
    }

    // 4. Wrap Wide Tables & Append Chapter Prev/Next Pagination
    wrapTables(mainEl);
    appendChapterPagination(mainEl, currentIndex);

    // 5. Bind Reading Progress Indicator
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress, { passive: true });
    updateReadingProgress();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReader);
  } else {
    initReader();
  }
})();
