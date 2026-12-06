(() => {
  'use strict';

  const i18n = {
    zh: {
      langSwitch: 'EN',
      skipLink: '跳至主要內容',
      backHome: '返回小遊戲實驗室',
      pageTitle: 'Biased Coin Tossing Lab',
      subtitle: '-- 概率論與折騰的奇妙碰撞 --',
      alertWarning: '賭博無必勝，折騰有極限。如果發現自己對概率遊戲產生依賴，請及時尋求幫助。',
      hotline: '香港戒賭中心熱線: +852 2426 6262',
      visitSite: '訪問戒賭輔導網站',
      paramTitle: '實驗參數設置',
      modeRandom: '隨機',
      modeFixed: '自定義概率',
      tossNum: '拋擲數量',
      accumulateHint: '* 每次點擊拋擲將會把數量「累積」到總數據中',
      nonAccumulateHint: '* 自定義模式不累積，每次均為獨立拋擲',
      probHeads: '正面概率 (Heads)',
      probTails: '反面概率 (Tails)',
      randomHint: '* 隨機模式下強制使用 50% 真實隨機率',
      btnReset: '重置',
      btnTossAcc: '拋擲',
      btnToss: '拋擲',
      fallacyTitle: '認知突破：大數法則與賭徒謬誤',
      fallacyP1: '下一投出現正面的理論概率：',
      fallacyP2: '無論先前連續拋出多少次相同結果，下一次出現正面的理論概率永遠是 50%，因為硬幣並沒有記憶，每一次拋擲都是完全獨立的事件。',
      boardTitle: '結果看板',
      totalTosses: '總計拋擲',
      currentTosses: '本次拋擲',
      accHeads: '累積正面',
      accTails: '累積反面',
      singleHeads: '本次正面',
      singleTails: '本次反面',
      maxStreak: '最長連擊',
      luckEval: '運氣評估',
      rawStreamTitle: '歷史數據流 (Raw Stream)',
      waitingData: '等待拋擲數據寫入...',
      dataTooLarge: '(數據量過大，僅展示最後 1500 筆)',
      unitToss: '拋',
      unitTimes: '次',
      chartTitle: '常態分佈理論值 vs 實際落點',
      xAxis: '正面出現次數',
      luckSSR1: '歐氣爆表 (SSR)',
      luckSR: '手氣極佳 (SR)',
      luckSSR2: '天選非酋 (SSR)',
      luckR: '手氣略背 (R)',
      luckN: '正常水平 (N)',
      yAxis: '出現概率 (Probability)',
      tooltipProb: '發生概率約',
      errInvalid: '拋擲數量不可低於 {min}，且概率須介於 0.0 到 1.0 之間。'
    },
    en: {
      langSwitch: '中文',
      skipLink: 'Skip to main content',
      backHome: 'Back to Mini Games Lab',
      pageTitle: 'Biased Coin Tossing Lab',
      subtitle: '-- Where Probability Meets Tinkering --',
      alertWarning: 'Gambling has no guaranteed win. If you notice signs of dependency, please seek help.',
      hotline: 'HK Gamblers Recovery Hotline: +852 2426 6262',
      visitSite: 'Visit Recovery Website',
      paramTitle: 'Parameters',
      modeRandom: 'Random',
      modeFixed: 'Custom Prob.',
      tossNum: 'Number of Tosses',
      accumulateHint: '* Each click accumulates tosses into the total dataset',
      nonAccumulateHint: '* Custom mode resets each run as an independent experiment',
      probHeads: 'Heads Probability',
      probTails: 'Tails Probability',
      randomHint: '* Forced 50% cryptographic random probability in Random mode',
      btnReset: 'Reset',
      btnTossAcc: 'Toss',
      btnToss: 'Toss Coin',
      fallacyTitle: "Law of Large Numbers & Gambler's Fallacy",
      fallacyP1: 'Theoretical probability for next toss:',
      fallacyP2: 'No matter how many times you saw heads or tails in a row, the next toss is still 50%, because coins have no memory and each toss is independent.',
      boardTitle: 'Dashboard',
      totalTosses: 'Total Tosses',
      currentTosses: 'Current Tosses',
      accHeads: 'Total Heads',
      accTails: 'Total Tails',
      singleHeads: 'Current Heads',
      singleTails: 'Current Tails',
      maxStreak: 'Max Streak',
      luckEval: 'Luck Rating',
      rawStreamTitle: 'Raw Stream',
      waitingData: 'Waiting for data...',
      dataTooLarge: '(Dataset too large; showing the last 1500 records)',
      unitToss: ' toss',
      unitTimes: 'x',
      chartTitle: 'Normal Distribution vs Actual Landing',
      xAxis: 'Number of Heads',
      luckSSR1: 'Extremely Lucky (SSR)',
      luckSR: 'Very Lucky (SR)',
      luckSSR2: 'Extremely Unlucky (SSR)',
      luckR: 'Unlucky (R)',
      luckN: 'Normal (N)',
      yAxis: 'Probability',
      tooltipProb: 'Probability ≈',
      errInvalid: 'Toss count must be at least {min} and probability between 0.0 and 1.0.'
    }
  };

  let currentLang = localStorage.getItem('lang') || 'zh';
  let globalHistory = [];
  let chartInstance = null;
  let currentMode = 'random';

  const numInput = document.getElementById('input_tosses_num');
  const rangeInput = document.getElementById('input_tosses_range');
  const probInput = document.getElementById('input_probability');
  const probRange = document.getElementById('input_prob_range');
  const tailsProbInput = document.getElementById('input_tails_probability');
  const tailsProbRange = document.getElementById('input_tails_prob_range');
  const formError = document.getElementById('form_error');

  function dict() {
    return i18n[currentLang] || i18n.zh;
  }

  function showFormError(msg) {
    if (!formError) return;
    if (!msg) {
      formError.textContent = '';
      formError.classList.remove('show');
    } else {
      formError.textContent = msg;
      formError.classList.add('show');
    }
  }

  function applyStaticTranslations() {
    const t = dict();
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant' : 'en';
    const langBtn = document.getElementById('lang-switch');
    if (langBtn) langBtn.textContent = t.langSwitch;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
  }

  function updateModeLabels() {
    const t = dict();
    const accHint = document.getElementById('acc_hint');
    const btnToss = document.getElementById('btn_toss_text');
    const lHeads = document.getElementById('label_heads')?.querySelector('span');
    const lTails = document.getElementById('label_tails')?.querySelector('span');
    const lTotal = document.getElementById('label_total')?.querySelector('span');

    if (currentMode === 'random') {
      if (accHint) accHint.textContent = t.accumulateHint;
      if (btnToss) btnToss.textContent = t.btnTossAcc;
      if (lHeads) lHeads.textContent = t.accHeads;
      if (lTails) lTails.textContent = t.accTails;
      if (lTotal) lTotal.textContent = t.totalTosses;
    } else {
      if (accHint) accHint.textContent = t.nonAccumulateHint;
      if (btnToss) btnToss.textContent = t.btnToss;
      if (lHeads) lHeads.textContent = t.singleHeads;
      if (lTails) lTails.textContent = t.singleTails;
      if (lTotal) lTotal.textContent = t.currentTosses;
    }
  }

  function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('lang', currentLang);
    applyStaticTranslations();
    updateModeLabels();
    if (globalHistory.length > 0) {
      updateDashboard(parseFloat(probInput.value));
    }
  }

  function syncProb(source) {
    let val = parseFloat(source.value);
    if (isNaN(val)) return;
    val = Math.max(0, Math.min(1, val));

    let heads;
    let tails;
    if (source.id.includes('tails')) {
      tails = val;
      heads = 1 - tails;
    } else {
      heads = val;
      tails = 1 - heads;
    }
    heads = Math.round(heads * 100) / 100;
    tails = Math.round(tails * 100) / 100;

    probInput.value = String(heads);
    probRange.value = String(heads);
    tailsProbInput.value = String(tails);
    tailsProbRange.value = String(tails);
  }

  function resetAll() {
    globalHistory = [];
    showFormError('');
    const t = dict();

    const lockProb = currentMode === 'random';
    probInput.disabled = lockProb;
    probRange.disabled = lockProb;
    tailsProbInput.disabled = lockProb;
    tailsProbRange.disabled = lockProb;

    document.getElementById('total_tosses_badge').textContent = `0${t.unitToss}`;
    document.getElementById('res_heads').textContent = `0${t.unitTimes}`;
    document.getElementById('res_tails').textContent = `0${t.unitTimes}`;
    document.getElementById('res_streak').textContent = `0${t.unitTimes}`;

    const luckEl = document.getElementById('res_luck');
    luckEl.textContent = '-';
    luckEl.style.color = 'var(--secondary-color)';

    const streamBox = document.getElementById('history_stream');
    streamBox.textContent = '';
    const wait = document.createElement('span');
    wait.className = 'waiting-msg';
    wait.textContent = t.waitingData;
    streamBox.appendChild(wait);

    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
  }

  function setMode(mode) {
    currentMode = mode;
    resetAll();

    const randBtn = document.getElementById('btn_mode_random');
    const fixBtn = document.getElementById('btn_mode_fixed');
    randBtn?.classList.toggle('active', mode === 'random');
    randBtn?.setAttribute('aria-pressed', String(mode === 'random'));
    fixBtn?.classList.toggle('active', mode === 'fixed');
    fixBtn?.setAttribute('aria-pressed', String(mode === 'fixed'));

    const probHint = document.getElementById('prob_hint');
    const notice = document.getElementById('gamblers_fallacy_notice');

    if (mode === 'random') {
      numInput.min = '1';
      rangeInput.min = '1';
      numInput.value = '1';
      rangeInput.value = '1';
      probInput.value = '0.5';
      probRange.value = '0.5';
      tailsProbInput.value = '0.5';
      tailsProbRange.value = '0.5';
      probInput.disabled = true;
      probRange.disabled = true;
      tailsProbInput.disabled = true;
      tailsProbRange.disabled = true;
      if (probHint) probHint.style.display = 'block';
      if (notice) notice.style.display = 'block';
    } else {
      numInput.min = '2';
      rangeInput.min = '2';
      if (parseInt(numInput.value, 10) < 2) {
        numInput.value = '2';
        rangeInput.value = '2';
      }
      probInput.disabled = false;
      probRange.disabled = false;
      tailsProbInput.disabled = false;
      tailsProbRange.disabled = false;
      if (probHint) probHint.style.display = 'none';
      if (notice) notice.style.display = 'none';
    }
    updateModeLabels();
  }

  function generateResult(prob) {
    if (currentMode === 'random') {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] / 4294967296 < 0.5 ? 'H' : 'T';
    }
    return Math.random() < prob ? 'H' : 'T';
  }

  function normalPDF(x, mu, sigma) {
    if (sigma === 0) return x === mu ? 1 : 0;
    return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * ((x - mu) / sigma) ** 2);
  }

  function startSimulation() {
    const tossesToAdd = parseInt(numInput.value, 10);
    const prob = parseFloat(probInput.value);
    const minToss = parseInt(numInput.min, 10);

    if (isNaN(tossesToAdd) || tossesToAdd < minToss || isNaN(prob) || prob < 0 || prob > 1) {
      showFormError(dict().errInvalid.replace('{min}', String(minToss)));
      return;
    }
    showFormError('');

    // Fixed mode is independent per run and stays editable for subsequent runs
    if (currentMode === 'fixed') {
      globalHistory = [];
    }

    for (let i = 0; i < tossesToAdd; i++) {
      globalHistory.push(generateResult(prob));
    }

    updateDashboard(prob);
  }

  function updateDashboard(prob) {
    const totalTosses = globalHistory.length;
    if (totalTosses === 0) return;
    const t = dict();

    let headsCount = 0;
    let currentStreak = 0;
    let maxStreak = 0;
    let lastResult = '';

    const streamBox = document.getElementById('history_stream');
    streamBox.textContent = '';

    if (totalTosses > 1500) {
      const warn = document.createElement('div');
      warn.style.width = '100%';
      warn.style.color = '#CBD5E1';
      warn.style.fontSize = '0.85rem';
      warn.style.paddingBottom = '8px';
      warn.textContent = t.dataTooLarge;
      streamBox.appendChild(warn);
    }

    const frag = document.createDocumentFragment();
    for (let i = 0; i < totalTosses; i++) {
      const result = globalHistory[i];
      if (result === 'H') headsCount++;

      if (result === lastResult) currentStreak++;
      else {
        currentStreak = 1;
        lastResult = result;
      }
      if (currentStreak > maxStreak) maxStreak = currentStreak;

      if (totalTosses - i <= 1500) {
        const tag = document.createElement('span');
        tag.className = `tag-${result.toLowerCase()}`;
        tag.textContent = result;
        frag.appendChild(tag);
      }
    }
    streamBox.appendChild(frag);
    streamBox.scrollTop = streamBox.scrollHeight;

    const tailsCount = totalTosses - headsCount;
    document.getElementById('total_tosses_badge').textContent = `${totalTosses}${t.unitToss}`;
    document.getElementById('res_heads').textContent = `${headsCount}${t.unitTimes} (${((headsCount / totalTosses) * 100).toFixed(1)}%)`;
    document.getElementById('res_tails').textContent = `${tailsCount}${t.unitTimes} (${((tailsCount / totalTosses) * 100).toFixed(1)}%)`;
    document.getElementById('res_streak').textContent = `${maxStreak}${t.unitTimes}`;

    const pUsed = currentMode === 'random' ? 0.5 : prob;
    const expected = totalTosses * pUsed;
    const stdDev = Math.sqrt(totalTosses * pUsed * (1 - pUsed));

    let luckKey = 'luckN';
    let luckColor = 'var(--secondary-color)';
    if (stdDev > 0) {
      const zScore = (headsCount - expected) / stdDev;
      if (zScore > 2.5) { luckKey = 'luckSSR1'; luckColor = '#D33807'; }
      else if (zScore > 1.5) { luckKey = 'luckSR'; luckColor = '#A16207'; }
      else if (zScore < -2.5) { luckKey = 'luckSSR2'; luckColor = '#1D4ED8'; }
      else if (zScore < -1.5) { luckKey = 'luckR'; luckColor = '#475569'; }
    }
    const luckEl = document.getElementById('res_luck');
    luckEl.textContent = t[luckKey];
    luckEl.style.color = luckColor;

    updateDistributionChart(totalTosses, headsCount, expected, stdDev);
  }

  function updateDistributionChart(N, actualHeads, mu, sigma) {
    if (typeof Chart === 'undefined') return;
    const ctx = document.getElementById('distributionChart').getContext('2d');
    const t = dict();

    let minX = Math.max(0, Math.floor(mu - 4 * sigma));
    let maxX = Math.min(N, Math.ceil(mu + 4 * sigma));
    if (N <= 20) {
      minX = 0;
      maxX = N;
    }

    const labels = [];
    const dataNormal = [];
    const actualY = normalPDF(actualHeads, mu, sigma);

    for (let x = minX; x <= maxX; x++) {
      labels.push(x);
      dataNormal.push(normalPDF(x, mu, sigma));
    }

    const currentLabel = currentLang === 'zh' ? '最新落點 (Actual)' : 'Current (Actual)';
    const expectedLabel = currentLang === 'zh' ? '理論分佈曲線 (Expected)' : 'Expected Curve';

    if (!chartInstance) {
      chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: currentLabel,
              data: labels.map((x) => (x === actualHeads ? actualY : null)),
              borderColor: '#F9541C',
              backgroundColor: '#F9541C',
              pointRadius: 8,
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointHoverRadius: 10,
              type: 'scatter',
              order: 1
            },
            {
              label: expectedLabel,
              data: dataNormal,
              borderColor: '#94A3B8',
              backgroundColor: 'rgba(148, 163, 184, 0.22)',
              borderWidth: 2,
              fill: true,
              pointRadius: 0,
              tension: 0.4,
              order: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          animation: false,
          plugins: {
            legend: {
              position: 'top',
              onClick(e, legendItem, legend) {
                if (legendItem.datasetIndex === 1) return;
                Chart.defaults.plugins.legend.onClick.call(this, e, legendItem, legend);
              }
            },
            title: { display: true, text: t.chartTitle, font: { size: 14 } },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: ${t.tooltipProb} ${(context.parsed.y * 100).toFixed(2)}%`
              }
            }
          },
          scales: {
            x: { title: { display: true, text: t.xAxis }, grid: { display: false } },
            y: { display: true, title: { display: true, text: t.yAxis }, beginAtZero: true }
          }
        }
      });
    } else {
      chartInstance.options.plugins.title.text = t.chartTitle;
      chartInstance.options.scales.x.title.text = t.xAxis;
      chartInstance.options.scales.y.title.text = t.yAxis;
      chartInstance.data.datasets[0].label = currentLabel;
      chartInstance.data.datasets[1].label = expectedLabel;
      chartInstance.options.plugins.tooltip.callbacks.label = (context) =>
        `${context.dataset.label}: ${t.tooltipProb} ${(context.parsed.y * 100).toFixed(2)}%`;
      chartInstance.data.labels = labels;
      chartInstance.data.datasets[0].data = labels.map((x) => (x === actualHeads ? actualY : null));
      chartInstance.data.datasets[1].data = dataNormal;
      chartInstance.update();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    numInput.addEventListener('input', (e) => { rangeInput.value = e.target.value; });
    rangeInput.addEventListener('input', (e) => { numInput.value = e.target.value; });
    probInput.addEventListener('input', (e) => syncProb(e.target));
    probRange.addEventListener('input', (e) => syncProb(e.target));
    tailsProbInput.addEventListener('input', (e) => syncProb(e.target));
    tailsProbRange.addEventListener('input', (e) => syncProb(e.target));

    document.getElementById('lang-switch')?.addEventListener('click', toggleLanguage);
    document.getElementById('btn_mode_random')?.addEventListener('click', () => setMode('random'));
    document.getElementById('btn_mode_fixed')?.addEventListener('click', () => setMode('fixed'));
    document.getElementById('btn_reset')?.addEventListener('click', resetAll);
    document.getElementById('btn_toss')?.addEventListener('click', startSimulation);

    applyStaticTranslations();
    setMode('random');
  });
})();
