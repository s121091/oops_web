(() => {
  'use strict';

  const translations = {
    zh: {
      langBtn: 'EN',
      skipLink: '跳至主要內容',
      backHome: '返回小遊戲實驗室',
      dayLabel: '今日',
      timeLabel: '時間',
      movesLabel: '嘗試步數',
      matchedLabel: '已匹配',
      toyTitle: '解壓咖啡站',
      pourBtn: '倒咖啡',
      drinkBtn: '喝掉',
      gameTitle: 'Coffee & Tea Memory',
      gameSub: '-- 測試你的瞬間記憶力 / Test Your Memory --',
      btnBasic: '基礎模式 (4x4)',
      btnAdv: '進階模式 (4x6)',
      btnPeek: '偷看卡牌',
      btnReset: '重置遊戲',
      winTitle: '🎉 恭喜通關！',
      winDesc1: '你總共使用了 ',
      winDesc2: ' 步完成匹配。',
      winBtn: '再來一局',
      footerText: '© 2026 oops. 保留一切權利.'
    },
    en: {
      langBtn: '中文',
      skipLink: 'Skip to main content',
      backHome: 'Back to Mini Games Lab',
      dayLabel: 'Date',
      timeLabel: 'Time',
      movesLabel: 'Moves',
      matchedLabel: 'Matched',
      toyTitle: 'Coffee Station',
      pourBtn: 'Pour',
      drinkBtn: 'Drink',
      gameTitle: 'Coffee & Tea Memory',
      gameSub: '-- Test Your Memory --',
      btnBasic: 'Basic (4x4)',
      btnAdv: 'Advanced (4x6)',
      btnPeek: 'Peek Cards',
      btnReset: 'Reset Game',
      winTitle: '🎉 Congratulations!',
      winDesc1: 'You completed the game in ',
      winDesc2: ' moves.',
      winBtn: 'Play Again',
      footerText: '© 2026 oops. All rights reserved.'
    }
  };

  const CARD_ITEMS = [
    { src: 'images/americano.png', label: 'Americano' },
    { src: 'images/mixed-fruit-tea.png', label: 'Mixed Fruit Tea' },
    { src: 'images/cappuccino.png', label: 'Cappuccino' },
    { src: 'images/chamomile-tea.png', label: 'Chamomile Tea' },
    { src: 'images/earl-grey-tea.png', label: 'Earl Grey Tea' },
    { src: 'images/espresso.png', label: 'Espresso' },
    { src: 'images/jasmine-green-tea.png', label: 'Jasmine Green Tea' },
    { src: 'images/latte.png', label: 'Latte' },
    { src: 'images/mocha.png', label: 'Mocha' },
    { src: 'images/roasted-oolong-tea.png', label: 'Roasted Oolong Tea' },
    { src: 'images/tea-leaves.png', label: 'Tea Leaves' },
    { src: 'images/coffee-beans.png', label: 'Coffee Beans' }
  ];

  let currentLang = localStorage.getItem('lang') || 'zh';
  let pourInterval = null;
  let liquidLevel = 0;

  let hasFlippedCard = false;
  let lockBoard = false;
  let firstCard = null;
  let secondCard = null;
  let currentLevel = 'basic';
  let moves = 0;
  let matchedPairs = 0;
  let totalPairs = 8;

  const board = document.getElementById('game-board');
  const liquidEl = document.getElementById('coffee-liquid');
  const steamEl = document.getElementById('steam-effect');

  function applyTranslations() {
    const data = translations[currentLang] || translations.zh;
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (data[key] !== undefined) el.textContent = data[key];
    });
    const langBtn = document.getElementById('lang-switch');
    if (langBtn) langBtn.textContent = data.langBtn;
  }

  function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('lang', currentLang);
    applyTranslations();
  }

  // Fisher-Yates unbiased shuffle
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startPouring(e) {
    if (e && e.type === 'touchstart') e.preventDefault();
    if (liquidLevel >= 100 || !liquidEl) return;
    clearInterval(pourInterval);
    liquidEl.style.transition = 'height 0.1s linear';

    pourInterval = setInterval(() => {
      liquidLevel += 4;
      if (liquidLevel >= 100) {
        liquidLevel = 100;
        stopPouring();
        steamEl?.classList.add('active');
      }
      liquidEl.style.height = `${liquidLevel}%`;
    }, 40);
  }

  function stopPouring() {
    clearInterval(pourInterval);
    if (liquidLevel >= 80) steamEl?.classList.add('active');
  }

  function drinkCoffee() {
    clearInterval(pourInterval);
    liquidLevel = 0;
    steamEl?.classList.remove('active');
    if (liquidEl) {
      liquidEl.style.transition = 'height 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
      liquidEl.style.height = '0%';
    }
  }

  function updateStats() {
    const moveEl = document.getElementById('move-counter');
    const matchEl = document.getElementById('match-counter');
    if (moveEl) moveEl.textContent = String(moves);
    if (matchEl) matchEl.textContent = `${matchedPairs}/${totalPairs}`;

    if (matchedPairs === totalPairs) {
      setTimeout(() => {
        const finalEl = document.getElementById('final-moves');
        if (finalEl) finalEl.textContent = String(moves);
        document.getElementById('win-banner')?.classList.add('show');
      }, 450);
    }
  }

  function resetBoard() {
    hasFlippedCard = false;
    lockBoard = false;
    firstCard = null;
    secondCard = null;
  }

  function flipCard(card) {
    if (lockBoard || card.classList.contains('matched')) return;
    if (card === firstCard) return;

    card.classList.add('flipped');
    card.setAttribute('aria-pressed', 'true');

    if (!hasFlippedCard) {
      hasFlippedCard = true;
      firstCard = card;
      return;
    }

    secondCard = card;
    moves++;
    updateStats();
    checkForMatch();
  }

  function checkForMatch() {
    const c1 = firstCard;
    const c2 = secondCard;
    if (!c1 || !c2) return;

    const isMatch = c1.dataset.img === c2.dataset.img;
    if (isMatch) {
      lockBoard = true;
      setTimeout(() => {
        c1.classList.add('matched');
        c2.classList.add('matched');
        c1.disabled = true;
        c2.disabled = true;
        matchedPairs++;
        updateStats();
        resetBoard();
      }, 350);
    } else {
      lockBoard = true;
      setTimeout(() => {
        c1.classList.remove('flipped');
        c2.classList.remove('flipped');
        c1.setAttribute('aria-pressed', 'false');
        c2.setAttribute('aria-pressed', 'false');
        resetBoard();
      }, 900);
    }
  }

  function initGame(level) {
    if (!board) return;
    currentLevel = level;
    board.textContent = '';
    board.className = `board ${level}-grid`;
    document.getElementById('win-banner')?.classList.remove('show');

    const basicBtn = document.getElementById('btn-basic');
    const advBtn = document.getElementById('btn-advanced');
    basicBtn?.classList.toggle('active-mode', level === 'basic');
    basicBtn?.setAttribute('aria-pressed', String(level === 'basic'));
    advBtn?.classList.toggle('active-mode', level === 'advanced');
    advBtn?.setAttribute('aria-pressed', String(level === 'advanced'));

    totalPairs = level === 'basic' ? 8 : 12;
    const selected = CARD_ITEMS.slice(0, totalPairs);
    const deck = shuffleArray([...selected, ...selected]);

    deck.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      card.dataset.img = item.src;
      card.setAttribute('aria-label', `Card ${idx + 1}`);
      card.setAttribute('aria-pressed', 'false');

      const inner = document.createElement('div');
      inner.className = 'card-inner';

      const front = document.createElement('div');
      front.className = 'card-front';
      front.setAttribute('aria-hidden', 'true');

      const back = document.createElement('div');
      back.className = 'card-back';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.label;
      img.onerror = () => { img.src = '../../assets/images/cover-placeholder.svg'; };
      back.appendChild(img);

      inner.append(front, back);
      card.appendChild(inner);
      card.addEventListener('click', () => flipCard(card));
      board.appendChild(card);
    });

    resetBoard();
    moves = 0;
    matchedPairs = 0;
    updateStats();
  }

  function peekAllCards() {
    if (lockBoard) return;
    lockBoard = true;
    const cards = Array.from(document.querySelectorAll('#game-board .card'));
    cards.forEach((c) => {
      if (!c.classList.contains('matched')) c.classList.add('flipped');
    });
    setTimeout(() => {
      cards.forEach((c) => {
        if (!c.classList.contains('matched') && c !== firstCard) {
          c.classList.remove('flipped');
        }
      });
      lockBoard = false;
    }, 1800);
  }

  /* Analog + Digital Clock */
  function updateDigitalClock() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const h = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const dayEl = document.getElementById('day');
    const timeEl = document.getElementById('time');
    if (dayEl) dayEl.textContent = `${y}/${m}/${d}`;
    if (timeEl) timeEl.textContent = `${h}:${min}:${s}`;
  }

  const canvas = document.getElementById('canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let radius = canvas ? canvas.height / 2 : 100;
  if (ctx) {
    ctx.translate(radius, radius);
    radius *= 0.9;
  }

  function drawHand(context, pos, length, width, color) {
    context.beginPath();
    context.lineWidth = width;
    context.lineCap = 'round';
    context.strokeStyle = color;
    context.moveTo(0, 0);
    context.rotate(pos);
    context.lineTo(0, -length);
    context.stroke();
    context.rotate(-pos);
  }

  function drawClock() {
    if (!ctx) return;
    ctx.clearRect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);

    const grad = ctx.createRadialGradient(0, 0, radius * 0.92, 0, 0, radius * 1.04);
    grad.addColorStop(0, '#E5E7EB');
    grad.addColorStop(0.5, '#FFFFFF');
    grad.addColorStop(1, '#CBD5E1');

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = grad;
    ctx.lineWidth = radius * 0.06;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.07, 0, 2 * Math.PI);
    ctx.fillStyle = '#2E3038';
    ctx.fill();

    ctx.lineCap = 'round';
    for (let num = 0; num < 60; num++) {
      const ang = (num * Math.PI) / 30;
      ctx.rotate(ang);
      ctx.strokeStyle = num % 5 === 0 ? '#2E3038' : '#CBD5E1';
      ctx.lineWidth = num % 5 === 0 ? radius * 0.04 : radius * 0.015;
      ctx.beginPath();
      ctx.moveTo(0, num % 5 === 0 ? -radius * 0.76 : -radius * 0.85);
      ctx.lineTo(0, -radius * 0.94);
      ctx.stroke();
      ctx.rotate(-ang);
    }

    const now = new Date();
    const hour = ((now.getHours() % 12) * Math.PI) / 6 + (now.getMinutes() * Math.PI) / 360 + (now.getSeconds() * Math.PI) / 21600;
    const minute = (now.getMinutes() * Math.PI) / 30 + (now.getSeconds() * Math.PI) / 1800;
    const second = (now.getSeconds() * Math.PI) / 30;

    drawHand(ctx, hour, radius * 0.5, radius * 0.07, '#2E3038');
    drawHand(ctx, minute, radius * 0.75, radius * 0.05, '#2E3038');
    drawHand(ctx, second, radius * 0.85, radius * 0.03, '#F9541C');
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    initGame('basic');
    updateDigitalClock();
    drawClock();
    setInterval(() => {
      updateDigitalClock();
      drawClock();
    }, 1000);

    document.getElementById('lang-switch')?.addEventListener('click', toggleLanguage);
    document.getElementById('btn-basic')?.addEventListener('click', () => initGame('basic'));
    document.getElementById('btn-advanced')?.addEventListener('click', () => initGame('advanced'));
    document.getElementById('btn-peek')?.addEventListener('click', peekAllCards);
    document.getElementById('btn-reset')?.addEventListener('click', () => initGame(currentLevel));
    document.getElementById('win-play-again')?.addEventListener('click', () => initGame(currentLevel));

    const pourBtn = document.getElementById('btn-pour');
    if (pourBtn) {
      pourBtn.addEventListener('mousedown', startPouring);
      pourBtn.addEventListener('mouseup', stopPouring);
      pourBtn.addEventListener('mouseleave', stopPouring);
      pourBtn.addEventListener('touchstart', startPouring, { passive: false });
      pourBtn.addEventListener('touchend', stopPouring);
      pourBtn.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          startPouring();
        }
      });
      pourBtn.addEventListener('keyup', (e) => {
        if (e.key === ' ' || e.key === 'Enter') stopPouring();
      });
    }
    document.getElementById('btn-drink')?.addEventListener('click', drinkCoffee);
  });
})();
