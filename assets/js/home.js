// Shared GA4 conversion tracking & CRO UI (mobile sticky CTA + desktop QR modal).
// Never collects user input values or URL query parameters.
(() => {
  const APPS = {
    '6670315761': {
      id: 'id6670315761',
      name: '暗記無双',
      sub: 'SNSロック解除クイズ × 単語帳（無料）',
      icon: 'anki_musou_icon.png',
      url: 'https://apps.apple.com/jp/app/%E8%87%AA%E5%88%86%E3%81%A7%E4%BD%9C%E3%82%8B%E5%8D%98%E8%AA%9E%E5%B8%B3-%E6%9A%97%E8%A8%98%E7%84%A1%E5%8F%8C/id6670315761',
      cta: '無料DL ↗'
    },
    '6754508192': {
      id: 'id6754508192',
      name: '音楽が流せる筋トレタイマー',
      sub: '好きな音楽でHIIT・タバタ管理（無料）',
      icon: 'muscle_timer_icon.png',
      url: 'https://apps.apple.com/jp/app/%E9%9F%B3%E6%A5%BD%E3%81%8C%E6%B5%81%E3%81%9B%E3%82%8B%E7%AD%8B%E3%83%88%E3%83%AC%E3%82%BF%E3%82%A4%E3%83%9E%E3%83%BC-hiit-%E3%81%9F%E3%81%B0%E3%81%9F%E5%BC%8F/id6754508192',
      cta: '無料DL ↗'
    },
    '6759228838': {
      id: 'id6759228838',
      name: 'formX',
      sub: '動画から垂直跳び・タイム・骨格解析（無料）',
      icon: 'vertical_jump_icon_new.png',
      url: 'https://apps.apple.com/jp/app/%E3%82%BF%E3%82%A4%E3%83%A0%E6%B8%AC%E5%AE%9A-%E5%9E%82%E7%9B%B4%E8%B7%B3%E3%81%B3%E6%B8%AC%E5%AE%9A/id6759228838',
      cta: '無料DL ↗'
    },
    '6752814242': {
      id: 'id6752814242',
      name: 'スマートシャトルラン',
      sub: '20mシャトルラン音声再生＆記録（無料）',
      icon: 'shuttle_run_icon.png',
      url: 'https://apps.apple.com/jp/app/%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%82%B7%E3%83%A3%E3%83%88%E3%83%AB%E3%83%A9%E3%83%B3/id6752814242',
      cta: '無料DL ↗'
    },
    '6776552419': {
      id: 'id6776552419',
      name: 'トレリンク (TreLink)',
      sub: 'メニュー共有＆1RM記録の筋トレアプリ（無料）',
      icon: 'app_icon.png',
      url: 'https://apps.apple.com/jp/app/%E3%83%88%E3%83%AC%E3%83%AA%E3%83%B3%E3%82%AF-%E3%83%AA%E3%83%B3%E3%82%AF%E3%81%A7%E5%85%B1%E6%9C%89%E3%81%A7%E3%81%8D%E3%82%8B%E7%AD%8B%E3%83%88%E3%83%ACmemo%E3%82%A2%E3%83%97%E3%83%AA/id6776552419',
      cta: '無料DL ↗'
    },
    '6781968325': {
      id: 'id6781968325',
      name: '英単語バスター',
      sub: 'ゲーム感覚でTOEIC単語を攻略（無料）',
      icon: 'vocab_buster.png',
      url: 'https://apps.apple.com/jp/app/%E8%8B%B1%E5%8D%98%E8%AA%9E%E3%83%90%E3%82%B9%E3%82%BF%E3%83%BC/id6781968325',
      cta: '無料DL ↗'
    }
  };

  function getBasePrefix() {
    // Support nested pages if any
    const path = location.pathname;
    if (path.includes('/slashtyper/articles/')) return '../../';
    if (path.includes('/slashtyper/')) return '../';
    return '';
  }

  // 1. Unified GA4 click tracking
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || typeof window.gtag !== 'function') return;
    let destination;
    try {
      destination = new URL(link.href, location.href);
    } catch {
      return;
    }
    const placement =
      link.getAttribute('data-cta-placement') ||
      link.closest('section, aside, footer, header, nav')?.id ||
      link.closest('section, aside, footer, header, nav')?.className?.split(/\s+/)[0] ||
      'page';

    if (destination.hostname === 'apps.apple.com') {
      window.gtag('event', 'app_store_click', {
        app_id: destination.pathname.match(/id\d+/)?.[0] || '',
        placement,
        page_path: location.pathname
      });
    } else if (destination.hostname === 'chromewebstore.google.com') {
      window.gtag('event', 'chrome_store_click', {
        placement,
        page_path: location.pathname
      });
    } else if (destination.origin === location.origin && destination.pathname !== location.pathname) {
      window.gtag('event', 'content_select', {
        content_path: destination.pathname,
        placement,
        page_path: location.pathname
      });
    }
  });

  // 2. Inject shared CRO styles & UI on DOMContentLoaded
  function initCroUi() {
    const params = new URLSearchParams(location.search);
    if (
      params.get('embedded') === '1' ||
      params.get('app') === '1' ||
      document.body.classList.contains('is-embedded')
    ) {
      return;
    }

    const prefix = getBasePrefix();
    const style = document.createElement('style');
    style.textContent = `
      .kp-sticky-bar{position:fixed;left:0;right:0;bottom:0;z-index:1100;display:none;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(36,44,40,.12);box-shadow:0 -8px 24px rgba(0,0,0,.08);transform:translateY(110%);transition:transform .25s ease}
      .kp-sticky-bar.visible{transform:translateY(0)}
      body:has(#floatingSendBar.show) .kp-sticky-bar{visibility:hidden;pointer-events:none}
      html.dark-mode .kp-sticky-bar{background:rgba(15,23,42,.95);border-top-color:rgba(255,255,255,.12)}
      .kp-sticky-info{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
      .kp-sticky-info img{width:38px;height:38px;border-radius:9px;flex-shrink:0;object-fit:cover}
      .kp-sticky-text{min-width:0}
      .kp-sticky-title{font-size:13px;font-weight:700;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25}
      .kp-sticky-sub{font-size:11px;color:#4b5563;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25;margin-top:2px}
      html.dark-mode .kp-sticky-title{color:#f8fafc}
      html.dark-mode .kp-sticky-sub{color:#cbd5e1}
      .kp-sticky-btn{display:inline-flex;align-items:center;justify-content:center;background:#254d3e;color:#fff !important;font-size:12px;font-weight:700;padding:9px 14px;border-radius:8px;text-decoration:none;white-space:nowrap;flex-shrink:0}
      .kp-sticky-close{background:transparent;border:none;color:#64748b;font-size:18px;line-height:1;padding:4px;cursor:pointer;flex-shrink:0}
      @media(max-width:768px){.kp-sticky-bar{display:flex}body.kp-has-sticky{padding-bottom:74px}}
      .kp-qr-trigger{display:inline-flex;align-items:center;gap:6px;background:transparent;border:1px solid #bfc6b6;color:inherit;padding:9px 13px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}
      .kp-qr-trigger:hover{border-color:#254d3e;color:#254d3e}
      @media(max-width:768px){.kp-qr-trigger,.kp-desktop-only{display:none !important}}
      .kp-qr-backdrop{position:fixed;inset:0;z-index:2000;background:rgba(15,23,42,.55);display:none;align-items:center;justify-content:center;padding:20px}
      .kp-qr-backdrop.open{display:flex}
      .kp-qr-modal{background:#fff;color:#111827;border-radius:16px;max-width:340px;width:100%;padding:24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.25);position:relative}
      .kp-qr-modal img.kp-qr-img{width:200px;height:200px;display:block;margin:14px auto;border:1px solid #e5e7eb;border-radius:10px}
      .kp-qr-modal h3{margin:0 0 4px;font-size:17px}
      .kp-qr-modal p{margin:0;font-size:12px;color:#4b5563;line-height:1.6}
      .kp-qr-modal-close{position:absolute;top:10px;right:12px;background:transparent;border:none;font-size:22px;color:#6b7280;cursor:pointer}
      .kp-qr-modal-link{display:inline-block;margin-top:12px;font-size:12px;font-weight:600;color:#254d3e;text-decoration:underline}
    `;
    document.head.appendChild(style);

    // Build QR Modal
    const backdrop = document.createElement('div');
    backdrop.className = 'kp-qr-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML = `
      <div class="kp-qr-modal">
        <button type="button" class="kp-qr-modal-close" aria-label="閉じる">&times;</button>
        <h3 id="kp-qr-title"></h3>
        <p id="kp-qr-sub">iPhoneのカメラで読み取るとApp Storeが開きます</p>
        <img id="kp-qr-img" class="kp-qr-img" alt="App Store QRコード" width="200" height="200">
        <p>基本無料・登録不要ですぐ開始できます</p>
        <a id="kp-qr-direct" class="kp-qr-modal-link" target="_blank" rel="noopener noreferrer">ブラウザでApp Storeを開く ↗</a>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeModal = () => backdrop.classList.remove('open');
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('.kp-qr-modal-close')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qr-app]');
      if (!btn) return;
      const numericId = btn.getAttribute('data-qr-app').replace(/^id/, '');
      const app = APPS[numericId];
      if (!app) return;
      document.getElementById('kp-qr-title').textContent = app.name;
      document.getElementById('kp-qr-img').src = `${prefix}assets/images/qr/${app.id}.svg`;
      document.getElementById('kp-qr-direct').href = app.url;
      backdrop.classList.add('open');
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'qr_modal_open', { app_id: app.id, page_path: location.pathname });
      }
    });

    // Build Mobile Sticky Bar if not already present and not dismissed
    if (
      !document.querySelector('.sticky-mobile-cta, #sticky-mobile-cta, .kp-sticky-bar') &&
      sessionStorage.getItem('kp_sticky_closed') !== '1'
    ) {
      const meta = document.querySelector('meta[name="apple-itunes-app"]');
      const match = meta?.content?.match(/app-id=(\d+)/);
      const numericId = match ? match[1] : null;
      const app = numericId ? APPS[numericId] : null;
      if (app) {
        const bar = document.createElement('div');
        bar.className = 'kp-sticky-bar web-only';
        bar.setAttribute('aria-label', `${app.name} ダウンロードバー`);
        bar.innerHTML = `
          <div class="kp-sticky-info">
            <img src="${prefix}${app.icon}" alt="${app.name}">
            <div class="kp-sticky-text">
              <div class="kp-sticky-title">${app.name}</div>
              <div class="kp-sticky-sub">${app.sub}</div>
            </div>
          </div>
          <a class="kp-sticky-btn" href="${app.url}" target="_blank" rel="noopener noreferrer" data-cta-placement="sticky_mobile_bar">${app.cta}</a>
          <button type="button" class="kp-sticky-close" aria-label="閉じる">&times;</button>
        `;
        document.body.appendChild(bar);
        document.body.classList.add('kp-has-sticky');

        bar.querySelector('.kp-sticky-close').addEventListener('click', () => {
          bar.remove();
          document.body.classList.remove('kp-has-sticky');
          sessionStorage.setItem('kp_sticky_closed', '1');
        });

        const toggleBar = () => {
          if (window.scrollY > 280) bar.classList.add('visible');
          else bar.classList.remove('visible');
        };
        window.addEventListener('scroll', toggleBar, { passive: true });
        toggleBar();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCroUi);
  } else {
    initCroUi();
  }
})();
