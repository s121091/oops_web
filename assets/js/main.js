(() => {
  'use strict';

  const currentScript = document.currentScript;
  const SITE_ROOT = currentScript && currentScript.src
    ? new URL('../../', currentScript.src)
    : new URL('./', window.location.href);

  const resolveAsset = (path) => {
    if (!path) return '';
    if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
    return new URL(path.replace(/^\.?\//, ''), SITE_ROOT).href;
  };

  const PLACEHOLDER_COVER = resolveAsset('assets/images/cover-placeholder.svg');

  const FALLBACK_SONGS = [
    { title: 'Radio Wave', artist: 'By The Coast', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/cf/b6/7c/cfb67c76-5e4b-04e4-7109-68729fc21b4c/859745921435_cover.jpg/632x632bb-60.jpg', audio: 'assets/music/radio-wave.m4a' },
    { title: 'Blank Space', artist: 'Taylor Swift', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/db/91/88/db918861-6232-a2d1-16f6-b92f8cb415dc/00602537993772.rgb.jpg/632x632bb.webp', audio: 'assets/music/blank-space.m4a' },
    { title: 'Everywhere We Go', artist: '陳冠希、MC仁、廚房仔', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music/v4/11/33/d1/1133d149-ace3-3970-ad99-ffa5077cc43a/19620120727D01_IMAGE.jpg/592x592bf-60.jpg', audio: 'assets/music/everywhere-we-go.m4a' },
    { title: '最佳損友', artist: '陳奕迅', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/a4/fa/86/a4fa86d6-c23a-c37f-1251-00376ff144cd/00602498378830.rgb.jpg/592x592bf-60.jpg', audio: 'assets/music/zjsy.m4a' },
    { title: '畫', artist: '鄧紫棋', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/48/74/fe/4874fe6c-d349-36d2-aa5b-d76b5f1f764f/190374733809.jpg/632x632bb-60.jpg', audio: 'assets/music/hua.m4a' },
    { title: '逆光白', artist: '林俊傑', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/53/01/ca/5301cac3-425e-a155-f471-a341937daf32/4711099723225.jpg/416x416bb.webp', audio: 'assets/music/liv-a-little.m4a' },
    { title: '我不曾忘記', artist: 'Yuh_ChiliChili', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4b/ad/0e/4bad0ee9-0c07-25ec-d11b-c6a861b03341/193017095494.jpg/592x592bb.webp', audio: 'assets/music/ive-never-forgotten.m4a' },
    { title: '讓風告訴你', artist: 'Yuh_ChiliChili', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0c/98/30/0c983024-3556-ec38-5473-5fbf55da14c6/193017043648.jpg/592x592bb.webp', audio: 'assets/music/let-the-wind-tell-you.m4a' },
    { title: '如果突然想起我', artist: 'Yuh_ChiliChili', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/38/59/ee/3859ee83-6e26-f1d8-3c4c-28d817d07b64/193017075304.jpg/592x592bb.webp', audio: 'assets/music/if-you-think-of-me.m4a' },
    { title: '唯一', artist: '鄧紫棋', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/0e/8e/5f/0e8e5f85-b496-d4e4-066e-b92b0e94e0d6/196871486996.jpg/592x592bb.webp', audio: 'assets/music/only-one.m4a' },
    { title: 'Stay', artist: 'Zedd, Alessia Cara', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e5/08/90/e50890a8-205e-a810-dcda-44b614f99f5f/00602557442878.rgb.jpg/592x592bb.webp', audio: 'assets/music/stay.m4a' },
    { title: 'Sugar', artist: 'Maroon 5', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/b7/25/76/b72576f1-072e-3da2-60d5-2724a9bccf4a/14UMGIM31673.rgb.jpg/592x592bb.webp', audio: 'assets/music/sugar.m4a' },
    { title: 'I Really Want to Stay at Your House', artist: 'Samuel Kim, Lorien', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/16/bb/0c/16bb0cad-ad6c-b0e0-422b-74f8be80ed47/384.jpg/592x592bb.webp', audio: 'assets/music/i-really-want-to-stay-at-your-house.m4a' },
    { title: 'So Tired', artist: 'Nueki, Tolchonov', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f0/c3/5d/f0c35d05-fd45-6dbb-9f8c-434e3e3215e9/197188881757.jpg/592x592bb.webp', audio: 'assets/music/so-tired.m4a' },
    { title: 'Empty Love', artist: 'Lulleaux', cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/bb/14/cd/bb14cd7e-ff5b-ea74-6e1f-efef735b46d8/8715576192746_cover.jpg/592x592bb.webp', audio: 'assets/music/empty-love.m4a' }
  ];

  const mediaState = {
    activeSource: null,
    hasStartedPlaying: false,
    currentSong: null,
    musicAudio: null,
    podcastAudio: null,
    podcastEpisodes: [],
    currentPodcastIdx: 0,
    podcastLoaded: false,
    networkLoaded: false,
    updateMiniPlayer: null,
    pauseMusic: null,
    pausePodcast: null,
    playPodcast: null,
    toggleMusicPlay: null,
    renderMusic: null
  };

  let currentLang = localStorage.getItem('lang') || 'zh';
  let currentDict = {};

  const getDictValue = (key, fallback = '') => {
    if (!key) return fallback;
    const val = key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), currentDict);
    return val !== undefined ? val : fallback;
  };

  const formatTime = (s) => {
    if (!s || isNaN(s) || !isFinite(s)) return '00:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const getFlagEmoji = (code) => {
    if (!code || code.length !== 2) return '';
    return String.fromCodePoint(...code.toUpperCase().split('').map((c) => 127397 + c.charCodeAt(0)));
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fetchWithTimeout = async (url, ms = 10000) => {
    if (typeof AbortController === 'undefined') return fetch(url);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, { signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  const _entityDecoder = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  const stripRssHtml = (rawHtml) => {
    if (!rawHtml) return '';
    const stripped = String(rawHtml).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!_entityDecoder || !stripped.includes('&')) return stripped;
    _entityDecoder.innerHTML = stripped;
    return _entityDecoder.value.trim();
  };

  document.addEventListener('DOMContentLoaded', () => {
    initReducedMotionMedia();
    initScrollShield();
    initMobileMenu();
    initCarousel();
    initTerminal();
    initPodcast();
    initMusic();
    initMiniPlayer();
    initNetwork();
    initI18n();
  });

  /* ============================================================
     0. Reduced Motion, Scroll Shield & Mobile Navigation Drawer
     ============================================================ */
  function initReducedMotionMedia() {
    if (!prefersReducedMotion()) return;
    document.querySelectorAll('video[data-autoplay-motion]').forEach((vid) => {
      vid.removeAttribute('autoplay');
      vid.pause();
    });
  }

  function initScrollShield() {
    if (!document.querySelector('.podcast-playlist-box, .pro-playlist-container')) return;
    let lastScrollY = window.scrollY;
    let timer = null;

    const clearShield = () => {
      clearTimeout(timer);
      document.body.classList.remove('is-page-scrolling');
    };

    window.addEventListener('scroll', () => {
      if (Math.abs(window.scrollY - lastScrollY) < 2) return;
      lastScrollY = window.scrollY;
      document.body.classList.add('is-page-scrolling');
      clearTimeout(timer);
      timer = setTimeout(clearShield, 140);
    }, { passive: true });

    document.addEventListener('pointerdown', clearShield, { passive: true });
    document.addEventListener('touchstart', clearShield, { passive: true });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.getElementById('primaryNavLinks') || document.querySelector('.nav-links');
    if (!toggle || !links) return;

    const setOpen = (open) => {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      const icon = toggle.querySelector('i');
      if (icon) icon.className = open ? 'fas fa-times' : 'fas fa-bars';
      toggle.setAttribute(
        'aria-label',
        open ? getDictValue('nav.menuClose', 'Close navigation menu') : getDictValue('nav.menuOpen', 'Open navigation menu')
      );
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!links.classList.contains('is-open'));
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (links.classList.contains('is-open') && !e.target.closest('nav')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ============================================================
     1. Projects Horizontal Flat Card Rail
     ============================================================ */
  function initCarousel() {
    const slider = document.getElementById('projectSlider');
    if (!slider) return;
    const cards = Array.from(slider.querySelectorAll('.scroll-card'));
    if (!cards.length) return;

    const maskContainer = slider.closest('.scroll-mask-container');
    const mount = document.getElementById('dots-mount-point');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIdx = 0;
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';
    const dots = cards.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.dataset.index = String(i);
      dot.setAttribute('aria-label', `Project ${i + 1}`);
      if (i === 0) dot.setAttribute('aria-current', 'true');
      dot.addEventListener('click', () => scrollToCard(i));
      dotsContainer.appendChild(dot);
      return dot;
    });
    if (mount) mount.appendChild(dotsContainer);

    function getStepWidth() {
      const first = cards[0];
      if (!first) return 320;
      const gap = parseFloat(getComputedStyle(slider).gap) || 20;
      return first.offsetWidth + gap;
    }

    function syncRailState() {
      const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
      const sl = slider.scrollLeft;

      let closestIdx = 0;
      let minDist = Infinity;
      const baseLeft = cards[0] ? cards[0].offsetLeft : 0;
      cards.forEach((card, i) => {
        const dist = Math.abs((card.offsetLeft - baseLeft) - sl);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      });
      if (sl >= maxScroll - 4 && maxScroll > 4) {
        closestIdx = cards.length - 1;
      }
      currentIdx = closestIdx;

      dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentIdx);
        if (i === currentIdx) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });

      if (prevBtn) prevBtn.disabled = sl <= 4;
      if (nextBtn) nextBtn.disabled = sl >= maxScroll - 4;
      if (maskContainer) maskContainer.classList.toggle('at-end', sl >= maxScroll - 4);
    }

    function scrollToCard(idx) {
      if (idx < 0 || idx >= cards.length) return;
      const baseLeft = cards[0] ? cards[0].offsetLeft : 0;
      const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
      const target = Math.min(maxScroll, Math.max(0, cards[idx].offsetLeft - baseLeft));
      slider.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }

    prevBtn?.addEventListener('click', () => {
      const target = Math.max(0, slider.scrollLeft - getStepWidth());
      slider.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });

    nextBtn?.addEventListener('click', () => {
      const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
      const target = Math.min(maxScroll, slider.scrollLeft + getStepWidth());
      slider.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });

    if (maskContainer) {
      maskContainer.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollToCard(Math.min(cards.length - 1, currentIdx + 1));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollToCard(Math.max(0, currentIdx - 1));
        }
      });
    }

    let rafId = null;
    slider.addEventListener('scroll', () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        syncRailState();
      });
    }, { passive: true });

    window.addEventListener('resize', syncRailState, { passive: true });
    syncRailState();
  }

  /* Shared Custom Progress Bar Scrubber (used by Podcast & Music) */
  function bindProgressScrubber({ wrapper, fill, getAudio, onPreview, onCommit }) {
    if (!wrapper || !fill) return () => false;
    let isDragging = false;

    const updateAria = (pct, cur = 0, dur = 0) => {
      wrapper.setAttribute('aria-valuenow', String(Math.round(pct)));
      wrapper.setAttribute('aria-valuetext', `${formatTime(cur)} / ${formatTime(dur)}`);
    };

    const scrubToClientX = (clientX) => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      fill.style.width = `${pct * 100}%`;
      const aud = getAudio();
      if (aud && aud.duration) {
        const cur = pct * aud.duration;
        updateAria(pct * 100, cur, aud.duration);
        if (onPreview) onPreview(cur, aud.duration);
      } else {
        updateAria(pct * 100, 0, 0);
      }
    };

    const finishScrub = () => {
      if (!isDragging) return;
      isDragging = false;
      fill.style.transition = '';
      fill.classList.remove('active');
      const aud = getAudio();
      if (aud && aud.duration) {
        const pct = Math.max(0, Math.min(1, (parseFloat(fill.style.width) || 0) / 100));
        aud.currentTime = pct * aud.duration;
        if (onCommit) onCommit(aud);
      }
    };

    wrapper.addEventListener('mousedown', (e) => {
      isDragging = true;
      fill.style.transition = 'none';
      fill.classList.add('active');
      scrubToClientX(e.clientX);
    });
    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        e.preventDefault();
        scrubToClientX(e.clientX);
      }
    });
    document.addEventListener('mouseup', finishScrub);

    wrapper.addEventListener('touchstart', (e) => {
      isDragging = true;
      fill.style.transition = 'none';
      fill.classList.add('active');
      scrubToClientX(e.touches[0].clientX);
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (isDragging) scrubToClientX(e.touches[0].clientX);
    }, { passive: true });
    document.addEventListener('touchend', finishScrub);

    wrapper.addEventListener('keydown', (e) => {
      const aud = getAudio();
      if (!aud || !aud.duration) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        aud.currentTime = Math.min(aud.duration, aud.currentTime + 5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        aud.currentTime = Math.max(0, aud.currentTime - 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        aud.currentTime = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        aud.currentTime = aud.duration;
      }
    });

    return () => isDragging;
  }

  /* ============================================================
     2. Podcast Player
     ============================================================ */
  function initPodcast() {
    if (!document.getElementById('PodcastHero')) return;

    const shows = [
      { id: 'apple_news', name: 'Apple\nNews', rss: 'https://apple.news/podcast/apple_news_today', cover: 'https://news-assets.apple.com/podcast/image/b9e3a3f7-8d79-4d57-de2c-76b84dc3dc1c/PD_News_ShowCovers_ANT.jpg' },
      { id: 'bbc_6min', name: 'BBC\n6 Minute English', rss: 'https://podcasts.files.bbci.co.uk/p02pc9tn.rss', cover: 'https://ichef.bbci.co.uk/images/ic/480x480/p0hxqkd0.jpg' }
    ];

    let currentShow = 0;
    let episodes = [];
    let currentEpIdx = 0;
    let audio = null;
    let isVisRunning = false;

    const el = {
      stack: document.getElementById('podcastStack'),
      sidebar: document.getElementById('podcastSidebar'),
      cover: document.getElementById('episodeCover'),
      title: document.getElementById('podcastTitle'),
      desc: document.getElementById('podcastDesc'),
      date: document.getElementById('episodeDate'),
      progress: document.getElementById('podcastProgress'),
      wrapper: document.getElementById('PodcastHero')?.querySelector('.hero-progress-wrapper'),
      time: document.getElementById('podcastTime'),
      playBtn: document.getElementById('podcastPlayBtn'),
      playIcon: document.querySelector('#podcastPlayBtn i'),
      toggleDesc: document.getElementById('toggleDescBtn'),
      playlist: document.getElementById('podcastPlaylist')
    };

    const setTimeDisplay = (cur, dur) => {
      if (!el.time) return;
      el.time.textContent = '';
      const s1 = document.createElement('span');
      s1.className = 'highlight-time';
      s1.textContent = cur;
      const sep = document.createTextNode(' / ');
      const s2 = document.createElement('span');
      s2.className = 'highlight-time';
      s2.textContent = dur;
      el.time.append(s1, sep, s2);
    };

    const updateProgressAria = (pct, currentSec = 0, durationSec = 0) => {
      if (!el.wrapper) return;
      el.wrapper.setAttribute('aria-valuenow', String(Math.round(pct)));
      el.wrapper.setAttribute('aria-valuetext', `${formatTime(currentSec)} / ${formatTime(durationSec)}`);
    };

    function updatePlayerUI(playing, buffering = false) {
      if (el.playIcon) {
        el.playIcon.className = buffering
          ? 'fas fa-spinner fa-spin'
          : (playing ? 'fas fa-pause' : 'fas fa-play');
      }
      if (el.playBtn) {
        el.playBtn.setAttribute(
          'aria-label',
          playing ? getDictValue('podcast.pause', 'Pause podcast') : getDictValue('podcast.play', 'Play podcast')
        );
      }
      if (playing && !prefersReducedMotion()) {
        if (!isVisRunning) {
          isVisRunning = true;
          animateWave();
        }
      } else {
        isVisRunning = false;
        if (!playing) {
          document.querySelectorAll('.audio-wave span').forEach((b) => { b.style.height = '4px'; });
        }
      }
      el.playlist?.querySelectorAll('.playlist-item').forEach((item, idx) => {
        item.classList.toggle('playing', idx === currentEpIdx && playing);
      });
    }

    function animateWave() {
      if (!isVisRunning) return;
      requestAnimationFrame(animateWave);
      const active = el.playlist?.querySelector('.playlist-item.active');
      if (!active) return;
      const bars = active.querySelectorAll('.audio-wave span');
      if (!bars.length) return;
      const t = Date.now() / 150;
      bars.forEach((bar, i) => {
        const base = 25 + Math.sin(t + i * 1.5) * 20 + Math.random() * 15;
        bar.style.height = `${Math.max(10, Math.min(100, base))}%`;
      });
    }

    // Safely render plain-text RSS description without trusting raw HTML tags
    function renderSafeDescription(container, rawText) {
      container.textContent = '';
      if (!rawText) return;
      const normalized = rawText
        .replace(/\r\n/g, '\n')
        .replace(/(Learning English from the News|SUBSCRIBE TO OUR NEWSLETTER:|FIND BBC LEARNING ENGLISH HERE:|LIKE PODCASTS\?|Try some of our other popular podcasts|Find a full transcript)/gi, '\n$1\n')
        .replace(/(Visit our website|Follow us|They're all available)/gi, '\n$1');

      const lines = normalized.split('\n').map((l) => l.trim()).filter(Boolean);
      lines.forEach((line, idx) => {
        if (idx > 0) container.appendChild(document.createElement('br'));
        container.appendChild(document.createTextNode(line));
      });
    }

    function loadEpisode(idx) {
      if (idx < 0 || idx >= episodes.length) return;
      currentEpIdx = idx;
      mediaState.currentPodcastIdx = idx;
      const ep = episodes[idx];

      if (el.title) {
        el.title.removeAttribute('data-i18n');
        el.title.textContent = ep.title;
      }
      if (el.desc) {
        el.desc.removeAttribute('data-i18n');
        renderSafeDescription(el.desc, ep.desc);
        el.desc.style.maxHeight = null;
        el.desc.classList.remove('expanded');
      }
      if (el.date) {
        el.date.removeAttribute('data-i18n');
        el.date.textContent = '';
        el.date.appendChild(document.createTextNode(ep.dateStr));
        if (idx === 0) {
          const badge = document.createElement('span');
          badge.className = 'latest-badge';
          badge.textContent = 'LATEST';
          el.date.appendChild(badge);
        }
      }
      if (el.cover) {
        el.cover.onerror = () => { el.cover.src = PLACEHOLDER_COVER; };
        el.cover.src = ep.imgUrl || PLACEHOLDER_COVER;
      }

      if (audio) {
        audio.pause();
        audio = null;
        mediaState.podcastAudio = null;
      }
      updatePlayerUI(false);
      if (el.progress) el.progress.style.width = '0%';
      updateProgressAria(0, 0, 0);
      setTimeDisplay('00:00', ep.durationStr);

      el.playlist?.querySelectorAll('.playlist-item').forEach((item, i) => {
        item.classList.toggle('active', i === idx);
        item.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
      el.toggleDesc?.classList.remove('rotated');
      el.toggleDesc?.setAttribute('aria-expanded', 'false');
    }

    function playEpisode(idx) {
      if (!episodes.length) return;
      if (typeof mediaState.pauseMusic === 'function') mediaState.pauseMusic();
      if (idx !== currentEpIdx || !audio) {
        loadEpisode(idx);
      }
      const ep = episodes[currentEpIdx];
      if (!ep || !ep.mp3Url) return;

      if (!audio) {
        audio = new Audio(ep.mp3Url);
        mediaState.podcastAudio = audio;
        audio.addEventListener('waiting', () => updatePlayerUI(true, true));
        audio.addEventListener('playing', () => updatePlayerUI(true, false));
        audio.addEventListener('canplay', () => {
          if (!audio.paused) updatePlayerUI(true, false);
        });
        audio.addEventListener('error', () => updatePlayerUI(false, false));
        audio.addEventListener('timeupdate', () => {
          if (!isPodcastDragging() && audio.duration) {
            const pct = (audio.currentTime / audio.duration) * 100;
            if (el.progress) el.progress.style.width = `${pct}%`;
            updateProgressAria(pct, audio.currentTime, audio.duration);
            setTimeDisplay(formatTime(audio.currentTime), formatTime(audio.duration));
          }
        });
        audio.addEventListener('ended', () => {
          updatePlayerUI(false);
          if (el.progress) el.progress.style.width = '0%';
          updateProgressAria(0, 0, audio.duration || 0);
          if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
        });
      }

      if (audio.paused) {
        mediaState.activeSource = 'podcast';
        mediaState.hasStartedPlaying = true;
        updatePlayerUI(true, true);
        audio.play()
          .then(() => {
            updatePlayerUI(true, false);
            if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
          })
          .catch((err) => {
            console.warn('Podcast play failed:', err);
            updatePlayerUI(false, false);
          });
      } else {
        audio.pause();
        updatePlayerUI(false, false);
        if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
      }
    }

    function renderPlaylist() {
      if (!el.playlist) return;
      el.playlist.textContent = '';
      episodes.forEach((ep, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'playlist-item';

        const info = document.createElement('div');
        info.className = 'playlist-item-info';

        const titleEl = document.createElement('div');
        titleEl.className = 'pi-title';
        titleEl.textContent = ep.title;

        const dateEl = document.createElement('div');
        dateEl.className = 'pi-date';
        dateEl.textContent = `${ep.dateStr} • ${ep.durationStr}`;

        info.append(titleEl, dateEl);

        const iconBox = document.createElement('div');
        iconBox.className = 'status-icon-container';
        iconBox.setAttribute('aria-hidden', 'true');
        const wave = document.createElement('div');
        wave.className = 'audio-wave';
        for (let k = 0; k < 5; k++) wave.appendChild(document.createElement('span'));
        iconBox.appendChild(wave);

        item.append(info, iconBox);
        item.addEventListener('click', () => playEpisode(idx));
        el.playlist.appendChild(item);
      });
    }

    const CACHE_PREFIX = 'podcast_cache_v1_';
    const readCachedEpisodes = (showId) => {
      try {
        const raw = localStorage.getItem(CACHE_PREFIX + showId);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed.episodes) && parsed.episodes.length ? parsed.episodes : null;
      } catch {
        return null;
      }
    };
    const writeCachedEpisodes = (showId, list) => {
      try {
        localStorage.setItem(CACHE_PREFIX + showId, JSON.stringify({
          ts: Date.now(),
          episodes: list.slice(0, 30)
        }));
      } catch {}
    };

    async function fetchFeed(show, hasCache = false) {
      try {
        const proxy = `https://apple-news-proxy.oops.us.kg/?url=${encodeURIComponent(show.rss)}`;
        const res = await fetchWithTimeout(proxy, 10000);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const xml = await res.text();
        if (xml.trim().startsWith('<!DOCTYPE html>')) throw new Error('Received HTML');
        const doc = new DOMParser().parseFromString(xml, 'text/xml');
        if (doc.querySelector('parsererror')) throw new Error('XML parse error');

        const items = doc.querySelectorAll('item');
        if (!items.length) throw new Error('No items');

        let channelImg = show.cover;
        const imgTag = doc.querySelector('channel > image > url') || doc.getElementsByTagName('itunes:image')[0];
        if (imgTag) channelImg = imgTag.getAttribute('href') || imgTag.textContent || channelImg;

        const fetchedEpisodes = [];
        const maxItems = Math.min(items.length, 40);
        for (let i = 0; i < maxItems; i++) {
          const item = items[i];
          const enc = item.querySelector('enclosure');
          if (!enc) continue;
          const title = item.querySelector('title')?.textContent.trim() || 'Untitled';
          const mp3 = enc.getAttribute('url');
          const pubRaw = item.querySelector('pubDate')?.textContent;
          const dateObj = pubRaw ? new Date(pubRaw) : null;
          const dateStr = dateObj && !isNaN(dateObj)
            ? dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : '';

          const durEl = item.getElementsByTagName('itunes:duration')[0];
          let durSec = 0;
          if (durEl) {
            const d = durEl.textContent.trim();
            if (d.includes(':')) {
              const parts = d.split(':').map(Number);
              if (parts.length === 3) durSec = parts[0] * 3600 + parts[1] * 60 + parts[2];
              else if (parts.length === 2) durSec = parts[0] * 60 + parts[1];
            } else {
              durSec = parseFloat(d);
            }
          }
          const durStr = formatTime(durSec);

          let img = channelImg;
          const itemImg = item.getElementsByTagName('itunes:image')[0];
          if (itemImg) img = itemImg.getAttribute('href') || img;

          const rawDesc = item.querySelector('description')?.textContent || '';
          const desc = stripRssHtml(rawDesc);

          fetchedEpisodes.push({ title, mp3Url: mp3, durationStr: durStr, dateStr, imgUrl: img, desc });
        }

        if (fetchedEpisodes.length) {
          writeCachedEpisodes(show.id, fetchedEpisodes);
        }

        // Do not overwrite active show if user already switched to another show
        if (shows[currentShow]?.id !== show.id) return;

        // Avoid interrupting active playback on background revalidation
        const isCurrentlyPlaying = Boolean(audio && !audio.paused);
        const topChanged = !episodes.length || episodes[0]?.title !== fetchedEpisodes[0]?.title;
        if (!hasCache || (!isCurrentlyPlaying && (topChanged || fetchedEpisodes.length !== episodes.length))) {
          episodes = fetchedEpisodes;
          mediaState.podcastEpisodes = episodes;
          mediaState.podcastLoaded = true;
          if (episodes.length) {
            renderPlaylist();
            loadEpisode(0);
          } else if (el.playlist) {
            el.playlist.textContent = '';
            const empty = document.createElement('div');
            empty.className = 'playlist-loading';
            empty.textContent = getDictValue('podcast.noEpisodes', 'No episodes available.');
            el.playlist.appendChild(empty);
          }
        }
      } catch (e) {
        console.warn('Podcast feed unavailable:', e.message);
        if (hasCache || shows[currentShow]?.id !== show.id) return;
        if (el.title) {
          el.title.removeAttribute('data-i18n');
          el.title.textContent = getDictValue('podcast.loadError', 'Error loading podcast');
        }
        if (el.desc) {
          el.desc.removeAttribute('data-i18n');
          el.desc.textContent = getDictValue('podcast.loadErrorDesc', 'Could not fetch RSS feed.');
        }
        if (el.playlist) {
          el.playlist.textContent = '';
          const fail = document.createElement('div');
          fail.className = 'playlist-loading';
          fail.textContent = getDictValue('podcast.listError', 'Failed to load list.');
          el.playlist.appendChild(fail);
        }
      }
    }

    function loadShowFeed(idx) {
      const show = shows[idx];
      if (!show) return;
      const cached = readCachedEpisodes(show.id);
      if (cached) {
        episodes = cached;
        mediaState.podcastEpisodes = episodes;
        mediaState.podcastLoaded = true;
        renderPlaylist();
        loadEpisode(0);
        fetchFeed(show, true);
      } else {
        episodes = [];
        fetchFeed(show, false);
      }
    }

    function initSidebar() {
      if (!el.sidebar) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'timeline-wrapper';
      const track = document.createElement('div');
      track.className = 'timeline-track';
      const indicator = document.createElement('div');
      indicator.className = 'timeline-indicator';
      indicator.id = 'timelineIndicator';
      track.appendChild(indicator);

      shows.forEach((show, idx) => {
        const node = document.createElement('button');
        node.type = 'button';
        node.className = 'timeline-node' + (idx === 0 ? ' active' : '');
        node.dataset.index = String(idx);
        node.style.left = `${(idx / (shows.length - 1)) * 100}%`;
        node.setAttribute('aria-label', show.name.replace('\n', ' '));

        const dot = document.createElement('span');
        dot.className = 'timeline-dot';
        dot.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.className = 'timeline-label';
        label.textContent = show.name;

        node.append(dot, label);
        node.addEventListener('click', () => switchShow(idx));
        track.appendChild(node);
      });

      wrapper.appendChild(track);
      el.sidebar.appendChild(wrapper);
    }

    function updateSidebar(idx) {
      const indicator = document.getElementById('timelineIndicator');
      if (indicator) indicator.style.left = `${(idx / (shows.length - 1)) * 100}%`;
      el.sidebar?.querySelectorAll('.timeline-node').forEach((n, i) => {
        n.classList.toggle('active', i === idx);
        n.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
    }

    function initStack() {
      if (!el.stack) return;
      shows.forEach((show, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.id = `stack-card-${idx}`;
        card.className = 'stack-card';
        const img = document.createElement('img');
        img.className = 'stack-card-img';
        img.src = show.cover;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        card.appendChild(img);
        card.setAttribute('aria-label', show.name.replace('\n', ' '));
        card.addEventListener('click', () => switchShow(idx));
        el.stack.appendChild(card);
      });
      updateStack(currentShow);
    }

    function updateStack(active) {
      const total = shows.length;
      shows.forEach((_, idx) => {
        const card = document.getElementById(`stack-card-${idx}`);
        if (!card) return;
        const offset = (idx - active + total) % total;
        if (offset === 0) {
          card.style.zIndex = 10;
          card.style.transform = 'translate(-50%, 0) scale(1) rotate(0deg)';
          card.style.opacity = '1';
          card.classList.add('active');
        } else {
          const order = offset > total / 2 ? offset - total : offset;
          const x = order * 34;
          const scale = 1 - Math.abs(order) * 0.08;
          const z = 10 - Math.abs(order);
          const rot = order * 6;
          card.style.zIndex = z;
          card.style.transform = `translate(calc(-50% + ${x}px), 0) scale(${scale}) rotate(${rot}deg)`;
          card.style.opacity = Math.abs(order) > 2 ? '0' : String(1 - Math.abs(order) * 0.2);
          card.classList.remove('active');
        }
      });
    }

    function switchShow(idx) {
      if (idx === currentShow) return;
      currentShow = idx;
      updateSidebar(idx);
      updateStack(idx);
      if (el.playlist) {
        el.playlist.textContent = '';
        const loading = document.createElement('div');
        loading.className = 'playlist-loading';
        loading.textContent = getDictValue('podcast.switching', 'Switching show...');
        el.playlist.appendChild(loading);
      }
      if (el.title) el.title.textContent = 'Loading...';
      if (audio) {
        audio.pause();
        audio = null;
        mediaState.podcastAudio = null;
        updatePlayerUI(false);
      }
      loadShowFeed(idx);
    }

    const isPodcastDragging = bindProgressScrubber({
      wrapper: el.wrapper,
      fill: el.progress,
      getAudio: () => audio,
      onPreview: (cur, dur) => setTimeDisplay(formatTime(cur), formatTime(dur)),
      onCommit: (aud) => { if (aud.paused) playEpisode(currentEpIdx); }
    });

    el.toggleDesc?.addEventListener('click', () => {
      if (!el.desc) return;
      const expanded = el.desc.classList.toggle('expanded');
      el.desc.style.maxHeight = expanded ? `${el.desc.scrollHeight}px` : null;
      el.toggleDesc.classList.toggle('rotated', expanded);
      el.toggleDesc.setAttribute('aria-expanded', String(expanded));
    });

    el.playBtn?.addEventListener('click', () => playEpisode(currentEpIdx));

    // Touch swipe only (never hijack page vertical wheel scrolling)
    let touchStartX = 0;
    let touchStartY = 0;
    el.stack?.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    el.stack?.addEventListener('touchend', (e) => {
      const dx = touchStartX - e.changedTouches[0].clientX;
      const dy = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 45) {
        switchShow((currentShow + (dx > 0 ? 1 : -1) + shows.length) % shows.length);
      }
    }, { passive: true });

    initSidebar();
    initStack();
    loadShowFeed(0);

    mediaState.playPodcast = playEpisode;
    mediaState.pausePodcast = () => {
      if (audio && !audio.paused) {
        audio.pause();
        updatePlayerUI(false);
      }
    };
  }

  /* ============================================================
     3. Music Player
     ============================================================ */
  function initMusic() {
    const playlistEl = document.getElementById('pro-playlist');
    const coverEl = document.getElementById('pro-cover');
    if (!playlistEl || !coverEl) return;

    let originalSongs = [...FALLBACK_SONGS];
    let currentPlaylist = [...FALLBACK_SONGS];
    let currentSong = null;
    let isPlaying = false;
    let playMode = 'list'; // 'list' | 'single' | 'shuffle'
    let sortMode = 'default';
    let liked = [];
    try {
      liked = JSON.parse(localStorage.getItem('likedSongs')) || [];
    } catch {
      liked = [];
    }

    const audio = new Audio();
    audio.preload = 'none';
    let loadedAudioUrl = '';
    let musicCoversVisible = false;
    mediaState.musicAudio = audio;

    const el = {
      cover: coverEl,
      title: document.getElementById('pro-title'),
      artist: document.getElementById('pro-artist'),
      playBtn: document.getElementById('pro-play-btn'),
      likeBtn: document.getElementById('pro-like-btn'),
      curTime: document.getElementById('pro-time-current'),
      totalTime: document.getElementById('pro-time-total'),
      seek: document.getElementById('pro-seekbar'),
      progressFill: document.getElementById('pro-progress-fill'),
      playlist: playlistEl,
      notice: document.getElementById('pro-playlist-notice'),
      sortDropdown: document.getElementById('pro-sort-dropdown'),
      sortTrigger: document.getElementById('pro-sort-trigger'),
      sortLabel: document.getElementById('pro-sort-label'),
      sortMenu: document.getElementById('pro-sort-menu'),
      prev: document.getElementById('pro-prev-btn'),
      next: document.getElementById('pro-next-btn'),
      mode: document.getElementById('pro-mode-btn')
    };

    const showNotice = (msg) => {
      if (!el.notice) return;
      if (!msg) {
        el.notice.textContent = '';
        el.notice.classList.remove('show');
        return;
      }
      el.notice.textContent = msg;
      el.notice.classList.add('show');
      setTimeout(() => {
        el.notice?.classList.remove('show');
      }, 3500);
    };

    const updateModeUI = () => {
      if (!el.mode) return;
      const iconMap = {
        list: 'fas fa-retweet',
        single: 'fas fa-redo-alt',
        shuffle: 'fas fa-random'
      };
      const labelMap = {
        list: getDictValue('music.modeList', 'Play mode: Repeat All'),
        single: getDictValue('music.modeSingle', 'Play mode: Repeat One'),
        shuffle: getDictValue('music.modeShuffle', 'Play mode: Shuffle')
      };
      el.mode.classList.toggle('mode-active', playMode !== 'list');
      el.mode.title = labelMap[playMode];
      el.mode.setAttribute('aria-label', labelMap[playMode]);
      el.mode.textContent = '';
      const icon = document.createElement('i');
      icon.className = iconMap[playMode];
      icon.setAttribute('aria-hidden', 'true');
      el.mode.appendChild(icon);
    };

    const updatePlayButtonUI = () => {
      if (!el.playBtn) return;
      el.playBtn.textContent = '';
      const icon = document.createElement('i');
      icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
      if (!isPlaying) icon.style.transform = 'translateX(2px)';
      icon.setAttribute('aria-hidden', 'true');
      el.playBtn.appendChild(icon);
      el.playBtn.setAttribute(
        'aria-label',
        isPlaying ? getDictValue('music.pause', 'Pause') : getDictValue('music.play', 'Play')
      );
    };

    function updateLikeUI() {
      if (!currentSong || !el.likeBtn) return;
      const likedFlag = liked.includes(currentSong.title);
      el.likeBtn.className = likedFlag ? 'liked' : '';
      el.likeBtn.setAttribute(
        'aria-label',
        likedFlag ? getDictValue('music.unlike', 'Unlike track') : getDictValue('music.like', 'Like track')
      );
      el.likeBtn.setAttribute('aria-pressed', String(likedFlag));
      el.likeBtn.textContent = '';
      const icon = document.createElement('i');
      icon.className = likedFlag ? 'fas fa-heart' : 'far fa-heart';
      icon.setAttribute('aria-hidden', 'true');
      el.likeBtn.appendChild(icon);
    }

    function renderPlaylist() {
      el.playlist.textContent = '';
      currentPlaylist.forEach((song) => {
        const likedFlag = liked.includes(song.title);
        const isCurrent = Boolean(currentSong && currentSong.audio === song.audio);
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'pro-playlist-item' + (isCurrent ? ' active' : '');
        item.setAttribute('aria-current', isCurrent ? 'true' : 'false');

        const info = document.createElement('div');
        info.className = 'pro-item-info';

        const tSpan = document.createElement('span');
        tSpan.className = 'pro-item-title';
        tSpan.textContent = song.title;

        const aSpan = document.createElement('span');
        aSpan.className = 'pro-item-artist';
        aSpan.textContent = song.artist;

        info.append(tSpan, aSpan);
        item.appendChild(info);

        if (likedFlag) {
          const likeWrap = document.createElement('div');
          likeWrap.className = 'pro-item-like';
          likeWrap.setAttribute('aria-hidden', 'true');
          const heart = document.createElement('i');
          heart.className = 'fas fa-heart';
          likeWrap.appendChild(heart);
          item.appendChild(likeWrap);
        }

        item.addEventListener('click', () => loadSong(song, true));
        el.playlist.appendChild(item);
      });
    }

    function ensureAudioLoaded() {
      if (!currentSong) return;
      const targetUrl = resolveAsset(currentSong.audio);
      if (loadedAudioUrl !== targetUrl) {
        audio.src = targetUrl;
        loadedAudioUrl = targetUrl;
      }
    }

    function revealMusicCover() {
      musicCoversVisible = true;
      if (currentSong && el.cover) {
        el.cover.onerror = () => { el.cover.src = PLACEHOLDER_COVER; };
        el.cover.src = currentSong.cover || PLACEHOLDER_COVER;
      }
    }

    function togglePlay(force) {
      const wantPlay = force !== undefined ? force : audio.paused;
      if (wantPlay) {
        if (typeof mediaState.pausePodcast === 'function') mediaState.pausePodcast();
        revealMusicCover();
        ensureAudioLoaded();
        mediaState.activeSource = 'music';
        mediaState.hasStartedPlaying = true;
        audio.play()
          .then(() => {
            isPlaying = true;
            updatePlayButtonUI();
            if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
          })
          .catch((err) => {
            console.warn('Audio play error:', err);
            isPlaying = false;
            updatePlayButtonUI();
            if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
          });
      } else {
        audio.pause();
        isPlaying = false;
        updatePlayButtonUI();
        if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
      }
    }

    function loadSong(song, autoPlay = false) {
      if (!song) return;
      if (typeof mediaState.pausePodcast === 'function') mediaState.pausePodcast();
      currentSong = song;
      mediaState.currentSong = song;

      if (autoPlay) {
        revealMusicCover();
        ensureAudioLoaded();
      } else {
        // Defer downloading multi-MB .m4a until user presses Play or seeks
        audio.pause();
        loadedAudioUrl = '';
        audio.removeAttribute('src');
        if (musicCoversVisible) {
          el.cover.onerror = () => { el.cover.src = PLACEHOLDER_COVER; };
          el.cover.src = song.cover || PLACEHOLDER_COVER;
        }
      }
      if (el.title) {
        el.title.removeAttribute('data-i18n');
        el.title.textContent = song.title;
      }
      if (el.artist) el.artist.textContent = song.artist;
      if (el.progressFill) el.progressFill.style.width = '0%';
      if (el.seek) {
        el.seek.setAttribute('aria-valuenow', '0');
        el.seek.setAttribute('aria-valuetext', '00:00 / 00:00');
      }
      if (el.curTime) el.curTime.textContent = '00:00';
      if (el.totalTime) el.totalTime.textContent = '00:00';

      updateLikeUI();
      renderPlaylist();
      if (autoPlay) togglePlay(true);
      else {
        isPlaying = false;
        updatePlayButtonUI();
      }
      if (typeof mediaState.updateMiniPlayer === 'function') mediaState.updateMiniPlayer();
    }

    function playNext(fromEnded = false) {
      if (!currentPlaylist.length) return;
      if (fromEnded && playMode === 'single') {
        audio.currentTime = 0;
        togglePlay(true);
        return;
      }
      if (playMode === 'shuffle' && currentPlaylist.length > 1) {
        let randIdx;
        const curIdx = currentSong ? currentPlaylist.findIndex((s) => s.audio === currentSong.audio) : -1;
        do {
          randIdx = Math.floor(Math.random() * currentPlaylist.length);
        } while (randIdx === curIdx);
        loadSong(currentPlaylist[randIdx], true);
        return;
      }
      const idx = currentSong ? currentPlaylist.findIndex((s) => s.audio === currentSong.audio) : -1;
      const nextIdx = (idx + 1) % currentPlaylist.length;
      loadSong(currentPlaylist[nextIdx], true);
    }

    const sortKeyMap = {
      default: 'music.sortDefault',
      alphabet: 'music.sortAlpha',
      artist: 'music.sortArtist',
      liked: 'music.sortLiked'
    };

    function syncSortDropdownUI() {
      if (!el.sortMenu) return;
      const options = Array.from(el.sortMenu.querySelectorAll('.custom-select-option'));
      options.forEach((opt) => {
        const isSel = opt.dataset.value === sortMode;
        opt.classList.toggle('is-selected', isSel);
        opt.setAttribute('aria-selected', String(isSel));
      });
      if (el.sortLabel) {
        const i18nKey = sortKeyMap[sortMode] || 'music.sortDefault';
        el.sortLabel.dataset.i18n = i18nKey;
        const translated = getDictValue(i18nKey);
        if (translated) el.sortLabel.textContent = translated;
      }
    }

    function applySort(mode) {
      showNotice('');
      sortMode = mode || 'default';
      if (sortMode === 'default') {
        currentPlaylist = [...originalSongs];
      } else if (sortMode === 'alphabet') {
        currentPlaylist = [...originalSongs].sort((a, b) => a.title.localeCompare(b.title));
      } else if (sortMode === 'artist') {
        currentPlaylist = [...originalSongs].sort((a, b) => a.artist.localeCompare(b.artist));
      } else if (sortMode === 'liked') {
        const filtered = originalSongs.filter((s) => liked.includes(s.title));
        if (!filtered.length) {
          showNotice(getDictValue('music.noLikedMsg', 'No liked songs yet!'));
          sortMode = 'default';
          currentPlaylist = [...originalSongs];
        } else {
          currentPlaylist = filtered;
        }
      }
      syncSortDropdownUI();
      renderPlaylist();
    }

    el.playBtn?.addEventListener('click', () => togglePlay());
    el.next?.addEventListener('click', () => playNext(false));
    el.prev?.addEventListener('click', () => {
      if (!currentPlaylist.length) return;
      const idx = currentSong ? currentPlaylist.findIndex((s) => s.audio === currentSong.audio) : 0;
      const prevIdx = (idx - 1 + currentPlaylist.length) % currentPlaylist.length;
      loadSong(currentPlaylist[prevIdx], true);
    });

    el.mode?.addEventListener('click', () => {
      const order = ['list', 'single', 'shuffle'];
      playMode = order[(order.indexOf(playMode) + 1) % order.length];
      updateModeUI();
    });

    el.likeBtn?.addEventListener('click', () => {
      if (!currentSong) return;
      const idx = liked.indexOf(currentSong.title);
      if (idx > -1) liked.splice(idx, 1);
      else liked.push(currentSong.title);
      localStorage.setItem('likedSongs', JSON.stringify(liked));
      updateLikeUI();
      if (sortMode === 'liked') applySort('liked');
      else renderPlaylist();
    });

    const isMusicDragging = bindProgressScrubber({
      wrapper: el.seek,
      fill: el.progressFill,
      getAudio: () => audio,
      onPreview: (cur, dur) => {
        if (el.curTime) el.curTime.textContent = formatTime(cur);
        if (el.totalTime) el.totalTime.textContent = formatTime(dur);
      },
      onCommit: (aud) => { if (aud.paused) togglePlay(true); }
    });

    audio.addEventListener('timeupdate', () => {
      if (!isMusicDragging() && audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        if (el.progressFill) el.progressFill.style.width = `${pct}%`;
        if (el.seek) {
          el.seek.setAttribute('aria-valuenow', String(Math.round(pct)));
          el.seek.setAttribute('aria-valuetext', `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`);
        }
        if (el.curTime) el.curTime.textContent = formatTime(audio.currentTime);
        if (el.totalTime) el.totalTime.textContent = formatTime(audio.duration);
      }
    });

    audio.addEventListener('ended', () => playNext(true));

    // Custom accessible sort dropdown wiring
    if (el.sortDropdown && el.sortTrigger && el.sortMenu) {
      const options = Array.from(el.sortMenu.querySelectorAll('.custom-select-option'));
      let focusedOptIdx = 0;

      const setMenuOpen = (open) => {
        el.sortDropdown.classList.toggle('is-open', open);
        el.sortTrigger.setAttribute('aria-expanded', String(open));
        el.sortMenu.hidden = !open;
        if (open) {
          focusedOptIdx = Math.max(0, options.findIndex((o) => o.dataset.value === sortMode));
          options.forEach((o, i) => o.classList.toggle('is-focused', i === focusedOptIdx));
          el.sortMenu.focus();
        }
      };

      el.sortTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(el.sortMenu.hidden);
      });

      options.forEach((opt) => {
        opt.addEventListener('click', () => {
          applySort(opt.dataset.value);
          setMenuOpen(false);
          el.sortTrigger.focus();
        });
      });

      el.sortMenu.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          focusedOptIdx = (focusedOptIdx + 1) % options.length;
          options.forEach((o, i) => o.classList.toggle('is-focused', i === focusedOptIdx));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          focusedOptIdx = (focusedOptIdx - 1 + options.length) % options.length;
          options.forEach((o, i) => o.classList.toggle('is-focused', i === focusedOptIdx));
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const chosen = options[focusedOptIdx];
          if (chosen) applySort(chosen.dataset.value);
          setMenuOpen(false);
          el.sortTrigger.focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          setMenuOpen(false);
          el.sortTrigger.focus();
        }
      });

      document.addEventListener('click', (e) => {
        if (!el.sortMenu.hidden && !el.sortDropdown.contains(e.target)) {
          setMenuOpen(false);
        }
      });
    }

    mediaState.pauseMusic = () => togglePlay(false);
    mediaState.toggleMusicPlay = togglePlay;
    mediaState.renderMusic = (songs) => {
      if (songs && songs.length) {
        originalSongs = [...songs];
        applySort(sortMode);
        if (!currentSong) loadSong(currentPlaylist[0], false);
      }
      updateModeUI();
      syncSortDropdownUI();
    };

    updateModeUI();
    loadSong(currentPlaylist[0], false);

    // Defer external Music album cover until #Music section approaches viewport
    const musicSection = document.getElementById('Music');
    if (musicSection && 'IntersectionObserver' in window) {
      const musicObs = new IntersectionObserver((entries, obs) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealMusicCover();
          obs.disconnect();
        }
      }, { rootMargin: '300px 0px' });
      musicObs.observe(musicSection);
    } else {
      revealMusicCover();
    }
  }

  /* ============================================================
     4. Floating Mini Player
     ============================================================ */
  function initMiniPlayer() {
    const mini = document.getElementById('mini-player');
    if (!mini) return;

    const cover = document.getElementById('mini-cover');
    const title = document.getElementById('mini-title');
    const subtitle = document.getElementById('mini-subtitle');
    const playBtn = document.getElementById('mini-play-btn');
    const progress = document.getElementById('mini-progress');

    mediaState.updateMiniPlayer = () => {
      let playing = false;
      if (mediaState.activeSource === 'music' && mediaState.currentSong) {
        const song = mediaState.currentSong;
        if (cover) {
          cover.onerror = () => { cover.src = PLACEHOLDER_COVER; };
          cover.src = song.cover || PLACEHOLDER_COVER;
        }
        if (title) title.textContent = song.title;
        if (subtitle) subtitle.textContent = song.artist;
        playing = Boolean(mediaState.musicAudio && !mediaState.musicAudio.paused);
      } else if (mediaState.activeSource === 'podcast') {
        const ep = mediaState.podcastEpisodes[mediaState.currentPodcastIdx];
        if (ep) {
          if (cover) {
            cover.onerror = () => { cover.src = PLACEHOLDER_COVER; };
            cover.src = ep.imgUrl || PLACEHOLDER_COVER;
          }
          if (title) title.textContent = ep.title;
          if (subtitle) subtitle.textContent = getDictValue('podcast.title', 'Podcast');
        }
        playing = Boolean(mediaState.podcastAudio && !mediaState.podcastAudio.paused);
      }

      if (playBtn) {
        playBtn.textContent = '';
        const icon = document.createElement('i');
        icon.className = playing ? 'fas fa-pause' : 'fas fa-play';
        if (!playing) icon.style.transform = 'translateX(2px)';
        icon.setAttribute('aria-hidden', 'true');
        playBtn.appendChild(icon);
        playBtn.setAttribute(
          'aria-label',
          playing ? getDictValue('music.pause', 'Pause') : getDictValue('music.play', 'Play')
        );
      }
    };

    playBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mediaState.activeSource === 'music' && typeof mediaState.toggleMusicPlay === 'function') {
        mediaState.toggleMusicPlay();
      } else if (mediaState.activeSource === 'podcast' && typeof mediaState.playPodcast === 'function') {
        mediaState.playPodcast(mediaState.currentPodcastIdx);
      }
      mediaState.updateMiniPlayer();
    });

    window.addEventListener('scroll', () => {
      if (!mediaState.activeSource || !mediaState.hasStartedPlaying) {
        mini.classList.remove('show', 'visible');
        return;
      }
      const sectionId = mediaState.activeSource === 'music' ? 'Music' : 'PodcastHero';
      const section = document.getElementById(sectionId);
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const out = rect.bottom < 80 || rect.top > window.innerHeight - 80;
      if (out) {
        if (!mini.classList.contains('show')) {
          mini.classList.add('show');
          requestAnimationFrame(() => mini.classList.add('visible'));
          mediaState.updateMiniPlayer();
        }
      } else {
        mini.classList.remove('visible');
        setTimeout(() => {
          if (!mini.classList.contains('visible')) mini.classList.remove('show');
        }, 250);
      }
    }, { passive: true });

    setInterval(() => {
      if (!mini.classList.contains('show') || !progress) return;
      const aud = mediaState.activeSource === 'music' ? mediaState.musicAudio : mediaState.podcastAudio;
      if (aud && aud.duration) {
        progress.style.width = `${(aud.currentTime / aud.duration) * 100}%`;
      }
    }, 500);

    // Dragging (mouse + touch)
    let isDraggingMini = false;
    let offsetX = 0;
    let offsetY = 0;

    const startDrag = (clientX, clientY) => {
      isDraggingMini = true;
      mini.style.transition = 'none';
      const rect = mini.getBoundingClientRect();
      offsetX = clientX - rect.left;
      offsetY = clientY - rect.top;
    };

    const moveDrag = (clientX, clientY) => {
      if (!isDraggingMini) return;
      let x = clientX - offsetX;
      let y = clientY - offsetY;
      const rect = mini.getBoundingClientRect();
      x = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
      y = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
      mini.style.bottom = 'auto';
      mini.style.right = 'auto';
      mini.style.left = `${x}px`;
      mini.style.top = `${y}px`;
    };

    const endDrag = () => {
      if (!isDraggingMini) return;
      isDraggingMini = false;
      mini.style.transition = 'opacity 0.25s ease, transform 0.25s ease, left 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)';
      const rect = mini.getBoundingClientRect();
      const edge = 20;
      mini.style.left = rect.left + rect.width / 2 < window.innerWidth / 2
        ? `${edge}px`
        : `${window.innerWidth - rect.width - edge}px`;
    };

    mini.addEventListener('mousedown', (e) => {
      if (e.target.closest('#mini-play-btn')) return;
      startDrag(e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', (e) => {
      if (isDraggingMini) {
        e.preventDefault();
        moveDrag(e.clientX, e.clientY);
      }
    });
    document.addEventListener('mouseup', endDrag);

    mini.addEventListener('touchstart', (e) => {
      if (e.target.closest('#mini-play-btn')) return;
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (isDraggingMini) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchend', endDrag);
  }

  /* ============================================================
     5. Network Info & Latency Probe Tools
     ============================================================ */
  function initNetwork() {
    const v4El = document.getElementById('ip-address-v4');
    if (!v4El) return;

    const APIs = [
      {
        name: 'ipwho.is',
        url: 'https://ipwho.is/',
        normalize: (d) => {
          if (!d || d.success === false) throw new Error('fail');
          return {
            ip: d.ip,
            country: d.country,
            country_code: d.country_code,
            city: d.city,
            connection: { asn: d.connection?.asn, org: d.connection?.org, isp: d.connection?.isp }
          };
        }
      },
      {
        name: 'ipapi.co',
        url: 'https://ipapi.co/json/',
        normalize: (d) => {
          if (!d || !d.ip) throw new Error('fail');
          let asn = null;
          if (d.asn) {
            const m = String(d.asn).match(/(\d+)/);
            if (m) asn = m[1];
          }
          return {
            ip: d.ip,
            country: d.country_name,
            country_code: d.country,
            city: d.city,
            connection: { asn, org: d.org, isp: d.org }
          };
        }
      },
      {
        name: 'ipify',
        url: 'https://api.ipify.org?format=json',
        normalize: (d) => {
          if (!d || !d.ip) throw new Error('fail');
          return {
            ip: d.ip,
            country: '',
            country_code: '',
            city: '',
            connection: { asn: null, org: '', isp: '' }
          };
        }
      }
    ];

    const detectionIds = ['d-vpn', 'd-proxy', 'd-tor', 'd-relay', 'd-hosting', 'd-anycast', 'd-mobile', 'd-edu', 'd-satellite'];

    function setLoadingSpinners(active) {
      detectionIds.forEach((id) => {
        const li = document.getElementById(id);
        const icon = li?.querySelector('.status-icon');
        if (!icon) return;
        icon.textContent = '';
        if (active) {
          icon.className = 'fas fa-spinner fa-spin status-icon neutral';
        } else {
          icon.className = 'fas fa-minus-circle status-icon neutral';
        }
      });
    }

    function createTag(text, cls) {
      const span = document.createElement('span');
      span.className = `info-tag ${cls}`;
      span.textContent = text;
      return span;
    }

    function resetUI() {
      mediaState.networkLoaded = false;
      v4El.textContent = getDictValue('tools.ipv4', 'IPv4: Detecting...');
      v4El.classList.remove('found');
      const v6 = document.getElementById('ip-address-v6');
      if (v6) v6.style.display = 'none';
      const loc = document.getElementById('ip-location');
      if (loc) loc.textContent = '...';

      const asnTags = document.getElementById('asn-tags');
      if (asnTags) {
        asnTags.textContent = '';
        asnTags.appendChild(createTag(getDictValue('tools.analyzing', 'Analyzing...'), 'tag-loading'));
      }
      const ipTags = document.getElementById('ip-tags');
      if (ipTags) {
        ipTags.textContent = '';
        ipTags.appendChild(createTag(getDictValue('tools.analyzing', 'Analyzing...'), 'tag-loading'));
      }
      const score = document.getElementById('fraud-score');
      if (score) {
        score.textContent = getDictValue('tools.calculating', 'Calculating...');
        score.style.color = '';
      }
      const svc = document.getElementById('service-type-val');
      if (svc) svc.textContent = getDictValue('tools.detecting', 'Detecting...');
      setLoadingSpinners(true);
    }

    function analyzeNetwork(isp, org) {
      const t = `${isp} ${org}`.toLowerCase();
      const res = {
        isVPN: false, isProxy: false, isTor: false, isRelay: false, isHosting: false,
        serviceType: 'N/A', isAnyCast: false, isMobile: false, isEdu: false, isSatellite: false
      };
      const mobile = ['mobile', 'wireless', 'cellular', 'gsm', 'lte', '5g', '3g', 'gprs', 't-mobile', 'at&t', 'verizon', 'vodafone'];
      const hosting = ['cloud', 'hosting', 'datacenter', 'server', 'vps', 'cdn', 'akamai', 'cloudflare', 'google', 'amazon', 'aws', 'azure', 'microsoft', 'digitalocean', 'linode', 'ovh'];
      const vpn = ['vpn', 'gateway', 'anonymous', 'privacy', 'expressvpn', 'nordvpn', 'mullvad', 'surfshark'];
      const proxy = ['proxy', 'socks'];
      const edu = ['university', 'college', 'school', 'education', '.edu'];

      if (mobile.some((k) => t.includes(k))) { res.isMobile = true; res.serviceType = 'Mobile ISP'; }
      if (proxy.some((k) => t.includes(k))) { res.isProxy = true; res.serviceType = 'Proxy Service'; }
      if (vpn.some((k) => t.includes(k))) { res.isVPN = true; res.serviceType = 'VPN Service'; }
      if (hosting.some((k) => t.includes(k))) res.isHosting = true;
      if (t.includes('icloud private relay')) {
        res.isRelay = true; res.isVPN = true; res.isHosting = true;
        res.serviceType = 'Apple Private Relay';
      }
      if (t.includes('tor exit')) res.isTor = true;
      if (edu.some((k) => t.includes(k))) { res.isEdu = true; res.serviceType = 'Education Network'; }
      if (['cloudflare', 'google', 'amazon'].some((k) => t.includes(k))) res.isAnyCast = true;
      if (['starlink', 'satellite'].some((k) => t.includes(k))) { res.isSatellite = true; res.serviceType = 'Satellite ISP'; }

      if (res.serviceType === 'N/A') {
        if (!t.trim()) res.serviceType = getDictValue('tools.unavailable', 'Unavailable');
        else if (res.isHosting) res.serviceType = 'Datacenter / Hosting';
        else if (res.isMobile) res.serviceType = 'Mobile Data';
        else res.serviceType = 'Residential ISP';
      }
      return res;
    }

    function calcRiskEstimate(analysis) {
      let score = 5;
      if (analysis.isHosting) score += 35;
      if (analysis.isVPN) score += 25;
      if (analysis.isProxy) score += 20;
      if (analysis.isTor) score += 40;
      return Math.min(100, score);
    }

    function updateDetectionUI(analysis) {
      const map = [
        ['d-vpn', 'isVPN'], ['d-proxy', 'isProxy'], ['d-tor', 'isTor'],
        ['d-relay', 'isRelay'], ['d-hosting', 'isHosting'],
        ['d-anycast', 'isAnyCast'], ['d-mobile', 'isMobile'],
        ['d-edu', 'isEdu'], ['d-satellite', 'isSatellite']
      ];
      map.forEach(([id, key]) => {
        const li = document.getElementById(id);
        const iconWrap = li?.querySelector('.status-icon');
        if (!iconWrap) return;
        const val = analysis[key] === true;
        iconWrap.className = `status-icon ${val ? 'true' : 'false'}`;
        iconWrap.textContent = '';
        const iEl = document.createElement('i');
        iEl.className = val ? 'fas fa-check-circle' : 'fas fa-times-circle';
        iEl.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(iEl);
      });
      const svc = document.getElementById('service-type-val');
      if (svc) {
        svc.removeAttribute('data-i18n');
        svc.textContent = analysis.serviceType;
      }
    }

    async function fetchNetworkInfo() {
      resetUI();
      for (const api of APIs) {
        try {
          const resp = await fetchWithTimeout(api.url, 5000);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const raw = await resp.json();
          const data = api.normalize(raw);

          mediaState.networkLoaded = true;
          v4El.removeAttribute('data-i18n');
          v4El.textContent = `IP: ${data.ip}`;
          v4El.classList.add('found');

          const loc = document.getElementById('ip-location');
          if (loc) {
            const locParts = [data.country, data.city].filter(Boolean).join(' - ');
            loc.textContent = locParts ? `${getFlagEmoji(data.country_code)} ${locParts}` : getDictValue('tools.unavailable', 'Unavailable');
          }

          const asnContainer = document.getElementById('asn-tags');
          if (asnContainer) {
            asnContainer.textContent = '';
            if (data.connection.asn) asnContainer.appendChild(createTag(`AS${data.connection.asn}`, 'tag-asn'));
            const orgName = data.connection.org || data.connection.isp;
            if (orgName) asnContainer.appendChild(createTag(orgName, 'tag-org'));
            if (!asnContainer.childNodes.length) asnContainer.appendChild(createTag(getDictValue('tools.unavailable', 'Unavailable'), 'tag-loading'));
          }

          const analysis = analyzeNetwork(data.connection.isp || '', data.connection.org || '');
          const score = calcRiskEstimate(analysis);
          const scoreEl = document.getElementById('fraud-score');
          if (scoreEl) {
            scoreEl.removeAttribute('data-i18n');
            scoreEl.textContent = `${score}/100`;
            scoreEl.style.color = score < 30
              ? 'var(--status-good-text)'
              : score < 70
                ? 'var(--status-medium-text)'
                : 'var(--status-bad-text)';
          }

          const tagsEl = document.getElementById('ip-tags');
          if (tagsEl) {
            tagsEl.textContent = '';
            if (analysis.isHosting || score > 50) tagsEl.appendChild(createTag(getDictValue('tools.idcTag', 'IDC'), 'tag-idc'));
            else tagsEl.appendChild(createTag(getDictValue('tools.ispTag', 'ISP'), 'tag-isp'));

            if (analysis.isAnyCast) tagsEl.appendChild(createTag(getDictValue('tools.anycastTag', 'Anycast IP'), 'tag-broadcast'));
            else if (analysis.isHosting) tagsEl.appendChild(createTag(getDictValue('tools.hostingTag', 'Non-native (Hosting)'), 'tag-broadcast'));
            else tagsEl.appendChild(createTag(getDictValue('tools.nativeTag', 'Native IP'), 'tag-native'));
          }

          updateDetectionUI(analysis);
          return;
        } catch (e) {
          console.warn(`${api.name} unavailable:`, e.message);
        }
      }

      // All APIs failed: stop spinners cleanly and show accessible fallback text
      mediaState.networkLoaded = true;
      v4El.removeAttribute('data-i18n');
      v4El.textContent = `IPv4: ${getDictValue('tools.unavailable', 'Unavailable')}`;
      const loc = document.getElementById('ip-location');
      if (loc) loc.textContent = getDictValue('tools.apiError', '⚠️ Unable to fetch network info');
      const scoreEl = document.getElementById('fraud-score');
      if (scoreEl) {
        scoreEl.removeAttribute('data-i18n');
        scoreEl.textContent = getDictValue('tools.unavailable', 'Unavailable');
      }
      const svc = document.getElementById('service-type-val');
      if (svc) {
        svc.removeAttribute('data-i18n');
        svc.textContent = getDictValue('tools.unavailable', 'Unavailable');
      }
      const asnContainer = document.getElementById('asn-tags');
      if (asnContainer) {
        asnContainer.textContent = '';
        asnContainer.appendChild(createTag(getDictValue('tools.unavailable', 'Unavailable'), 'tag-loading'));
      }
      const ipTags = document.getElementById('ip-tags');
      if (ipTags) {
        ipTags.textContent = '';
        ipTags.appendChild(createTag(getDictValue('tools.unavailable', 'Unavailable'), 'tag-error'));
      }
      setLoadingSpinners(false);
    }

    function testLatency() {
      document.querySelectorAll('.link-card[data-test-url]').forEach((card) => {
        const url = card.dataset.testUrl;
        const dot = card.querySelector('.status-dot');
        const text = card.querySelector('.latency-text');
        if (!dot || !text) return;

        dot.style.backgroundColor = 'var(--status-checking)';
        text.textContent = getDictValue('tools.linkStatus', 'Testing...');
        card.classList.remove('status-good', 'status-medium', 'status-bad');

        const start = Date.now();
        const img = new Image();
        let done = false;
        const finish = (ok) => {
          if (done) return;
          done = true;
          clearTimeout(timeout);
          dot.style.backgroundColor = '';
          text.removeAttribute('data-i18n');
          const dur = Date.now() - start;
          text.textContent = ok ? `${dur}ms` : getDictValue('tools.timeout', 'Timeout');
          if (!ok) card.classList.add('status-bad');
          else if (dur < 200) card.classList.add('status-good');
          else if (dur < 500) card.classList.add('status-medium');
          else card.classList.add('status-bad');
        };
        const timeout = setTimeout(() => finish(false), 3000);
        img.onload = () => finish(true);
        img.onerror = () => finish(false);
        img.src = `${url}?t=${start}`;
      });
    }

    document.getElementById('retest-btn')?.addEventListener('click', fetchNetworkInfo);
    document.getElementById('retest-ping-btn')?.addEventListener('click', testLatency);

    // Trigger IP & latency probes only when Tools section approaches viewport (saves 3G startup bandwidth)
    const linkSection = document.getElementById('Link');
    let networkTriggered = false;
    const runNetworkChecks = () => {
      if (networkTriggered) return;
      networkTriggered = true;
      fetchNetworkInfo();
      testLatency();
    };
    if (linkSection && 'IntersectionObserver' in window) {
      const netObs = new IntersectionObserver((entries, obs) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runNetworkChecks();
          obs.disconnect();
        }
      }, { rootMargin: '250px 0px' });
      netObs.observe(linkSection);
    } else {
      setTimeout(runNetworkChecks, 1500);
    }
  }

  /* ============================================================
     6. Internationalization (i18n)
     ============================================================ */
  function initI18n() {
    const switchBtn = document.querySelector('.lang-switch[data-action="toggle-lang"]') || document.querySelector('button.lang-switch');

    function applyTranslations(data) {
      currentDict = data;

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        // Do not overwrite live podcast/network data after loaded
        if (el.classList.contains('latency-text') && el.dataset.tested === 'true') return;
        const key = el.dataset.i18n;
        const val = key.split('.').reduce((o, k) => (o ? o[k] : undefined), data);
        if (val === undefined || typeof val === 'object') return;

        // If element wraps an icon + span.i18n-text, update only the span cleanly
        const textChild = el.querySelector('.i18n-text');
        if (textChild) textChild.textContent = val;
        else el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.dataset.i18nAria;
        const val = key.split('.').reduce((o, k) => (o ? o[k] : undefined), data);
        if (val !== undefined) el.setAttribute('aria-label', val);
      });

      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.dataset.i18nTitle;
        const val = key.split('.').reduce((o, k) => (o ? o[k] : undefined), data);
        if (val !== undefined) el.title = val;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        const val = key.split('.').reduce((o, k) => (o ? o[k] : undefined), data);
        if (val !== undefined) el.placeholder = val;
      });
    }

    async function loadLang(lang) {
      currentLang = lang;
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

      try {
        const res = await fetch(resolveAsset(`locales/${lang}.json`));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        applyTranslations(data);

        if (switchBtn) {
          switchBtn.textContent = lang === 'zh' ? 'EN' : '中文';
          switchBtn.setAttribute('aria-label', data.langSwitchAria || (lang === 'zh' ? 'Switch to English' : '切換至繁體中文'));
        }
        if (data.music?.songs && typeof mediaState.renderMusic === 'function') {
          mediaState.renderMusic(data.music.songs);
        }
        if (typeof mediaState.updateMiniPlayer === 'function') {
          mediaState.updateMiniPlayer();
        }
      } catch (e) {
        console.warn('Language load error:', e.message);
      }
    }

    if (currentLang === 'zh') {
      // HTML already ships in Traditional Chinese; defer JSON sync until browser is idle
      const scheduleZhLoad = () => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => { if (currentLang === 'zh') loadLang('zh'); }, { timeout: 3000 });
        } else {
          setTimeout(() => { if (currentLang === 'zh') loadLang('zh'); }, 1800);
        }
      };
      if (document.readyState === 'complete') scheduleZhLoad();
      else window.addEventListener('load', scheduleZhLoad, { once: true });
    } else {
      loadLang(currentLang);
    }

    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        const next = currentLang === 'zh' ? 'en' : 'zh';
        loadLang(next);
      });
    }
  }

  /* ============================================================
     7. Playful Easter-Egg Terminal
     ============================================================ */
  function initTerminal() {
    const term = document.getElementById('hackintosh-terminal');
    const body = document.getElementById('terminal-body');
    const output = document.getElementById('terminal-output');
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    if (!term || !body || !output || !form || !input) return;

    const initialNodes = Array.from(output.childNodes).map((n) => n.cloneNode(true));
    const cmdHistory = [];
    let historyCursor = -1;

    const COMMANDS = [
      'help', 'neofetch', 'whoami', 'dog', 'coffee',
      'sudo', 'play', 'pause', 'echo', 'clear'
    ];

    const appendLine = (text, cls = '') => {
      const p = document.createElement('p');
      p.className = cls ? `terminal-line ${cls}` : 'terminal-line';
      p.textContent = text;
      output.appendChild(p);
      while (output.children.length > 120) {
        output.removeChild(output.firstElementChild);
      }
    };

    const appendPromptEcho = (rawCmd) => {
      const p = document.createElement('p');
      p.className = 'terminal-line';
      const arrow = document.createElement('span');
      arrow.className = 'prompt';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '➜';
      const txt = document.createElement('span');
      txt.className = 'cmd';
      txt.textContent = rawCmd;
      p.append(arrow, txt);
      output.appendChild(p);
    };

    const appendNeofetchBlock = () => {
      const wrap = document.createElement('div');
      wrap.className = 'fetch-grid';
      const logo = document.createElement('div');
      logo.className = 'apple-logo';
      logo.setAttribute('aria-hidden', 'true');
      const icon = document.createElement('i');
      icon.className = 'fab fa-apple';
      logo.appendChild(icon);

      const info = document.createElement('div');
      info.className = 'fetch-info';
      const specs = [
        ['OS:', 'macOS Sequoia 15.5'],
        ['Host:', currentLang === 'en' ? 'Hackintosh' : '黑蘋果'],
        ['Kernel:', 'OpenCore 0.9.8'],
        ['CPU:', 'Intel Core i7-6700'],
        ['GPU:', 'AMD Radeon RX 6950 XT'],
        ['Memory:', '16GB DDR5']
      ];
      specs.forEach(([k, v]) => {
        const line = document.createElement('p');
        const kSpan = document.createElement('span');
        kSpan.className = 'key';
        kSpan.textContent = k;
        line.append(kSpan, document.createTextNode(v));
        info.appendChild(line);
      });
      wrap.append(logo, info);
      output.appendChild(wrap);
    };

    const runCommand = (rawInput) => {
      const trimmed = rawInput.trim();
      appendPromptEcho(rawInput);
      if (!trimmed) return;

      const tokens = trimmed.split(/\s+/);
      const cmd = tokens[0].toLowerCase();
      const argText = trimmed.slice(tokens[0].length).trim();

      switch (cmd) {
        case 'help':
        case '?':
          appendLine('Commands & Easter eggs:', 'term-accent');
          appendLine('  neofetch  | whoami | clear', 'term-muted');
          appendLine('  play      | pause  | echo', 'term-muted');
          appendLine('  dog       | coffee | sudo', 'term-muted');
          break;

        case 'neofetch':
          appendNeofetchBlock();
          break;

        case 'whoami':
          appendLine('oops — ISFP-T 😴', 'term-ok');
          break;

        case 'play':
          if (mediaState.activeSource === 'podcast' && typeof mediaState.playPodcast === 'function') {
            if (mediaState.podcastAudio && !mediaState.podcastAudio.paused) {
              appendLine('Podcast is already playing.', 'term-muted');
            } else {
              mediaState.playPodcast(mediaState.currentPodcastIdx || 0);
              appendLine('Resuming podcast...', 'term-ok');
            }
          } else if (typeof mediaState.toggleMusicPlay === 'function') {
            mediaState.toggleMusicPlay(true);
            appendLine(`Playing: ${mediaState.currentSong?.title || 'Radio Wave'}`, 'term-ok');
          }
          break;

        case 'pause':
          if (typeof mediaState.pausePodcast === 'function') mediaState.pausePodcast();
          if (typeof mediaState.pauseMusic === 'function') mediaState.pauseMusic();
          appendLine('Audio paused.', 'term-muted');
          break;

        case 'echo':
          appendLine(argText, 'term-muted');
          break;

        case 'clear':
          output.textContent = '';
          break;

        case 'sudo':
          appendLine('oops is not in the sudoers file. This incident will be reported.', 'term-err');
          break;

        case 'dog':
          appendLine('  / \\__', 'term-accent');
          appendLine(' (    @\\___', 'term-accent');
          appendLine(' /         O', 'term-accent');
          appendLine('Woof! Thanks for visiting oops.', 'term-muted');
          break;

        case 'coffee':
          appendLine('Brewing pour-over... ☕', 'term-ok');
          break;

        default:
          appendLine(`zsh: command not found: ${tokens[0]}`, 'term-err');
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value;
      if (val.trim()) {
        cmdHistory.unshift(val.trim());
        if (cmdHistory.length > 30) cmdHistory.pop();
      }
      historyCursor = -1;
      runCommand(val);
      input.value = '';
      body.scrollTop = body.scrollHeight;
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyCursor + 1 < cmdHistory.length) {
          historyCursor += 1;
          input.value = cmdHistory[historyCursor];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyCursor > 0) {
          historyCursor -= 1;
          input.value = cmdHistory[historyCursor];
        } else {
          historyCursor = -1;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        const cur = input.value.trim().toLowerCase();
        if (!cur || cur.includes(' ')) return;
        const match = COMMANDS.find((c) => c.startsWith(cur));
        if (match) {
          e.preventDefault();
          input.value = match + ' ';
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        output.textContent = '';
      }
    });

    body.addEventListener('click', () => {
      const sel = window.getSelection ? window.getSelection().toString() : '';
      if (!sel) input.focus({ preventScroll: true });
    });

    term.querySelectorAll('[data-term-win]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.termWin;
        if (act === 'reset') {
          term.classList.remove('is-minimized', 'is-expanded');
          output.textContent = '';
          initialNodes.forEach((n) => output.appendChild(n.cloneNode(true)));
          input.value = '';
          body.scrollTop = 0;
        } else if (act === 'minimize') {
          term.classList.toggle('is-minimized');
        } else if (act === 'expand') {
          term.classList.remove('is-minimized');
          term.classList.toggle('is-expanded');
          input.focus({ preventScroll: true });
        }
      });
    });
  }
})();
