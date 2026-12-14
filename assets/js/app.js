/* ==========================================================================
   CAVORA — Vanilla JS Application Controller (Zero Dependencies, GitHub Pages Ready)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.VELORA_DATA;
  const FREE_SHIP_TOMAN = 2500000;
  const FREE_SHIP_USD = 65;

  /* ----------------------------------------------------------------------
     State & Persistence (localStorage)
     ---------------------------------------------------------------------- */
  const state = {
    lang: loadStorage('velora_lang', 'fa') === 'en' ? 'en' : 'fa',
    cart: loadStorage('velora_cart', []),
    wishlist: loadStorage('velora_wishlist', []),
    carouselPage: 0,
    megaMenu: null,
    selectedVariantId: null,
    productQty: 1,
    activeProductTab: 'desc',
    shopFilters: {
      category: 'all',
      search: '',
      priceRange: 'all',
      inStockOnly: false,
      minRating: 0,
      sortBy: 'featured',
      wishlistOnly: false,
    },
    giftFilters: {
      occasion: 'all',
      recipient: 'all',
      giftType: 'all',
      budget: 'all',
    },
    faqCategory: 'all',
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore */
    }
  }

  /* ----------------------------------------------------------------------
     Helpers: i18n, Digits, Price, SVG Icons, Toast
     ---------------------------------------------------------------------- */
  function t(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.fa || obj.en || '';
  }

  function toLocalDigits(val) {
    const str = String(val);
    if (state.lang !== 'fa') return str;
    const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.replace(/\d/g, (d) => persian[Number(d)]);
  }

  function formatPrice(priceToman, priceUsd) {
    if (state.lang === 'fa') {
      return `${toLocalDigits(Number(priceToman).toLocaleString('en-US'))} تومان`;
    }
    return `$${Number(priceUsd).toLocaleString('en-US')}`;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const ICONS = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    heartFill: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    bag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    chevRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    telegram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="#C99752" stroke="#C99752" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
  };

  function dirArrow() {
    return state.lang === 'fa' ? ICONS.arrowLeft : ICONS.arrowRight;
  }

  function brandLogoHTML(size) {
    const iconDim = size === 'md' ? 38 : 30;
    const tagline = state.lang === 'fa' ? 'طعم ظرافت و لذت' : 'A TASTE OF ELEGANCE';
    return `
      <a href="index.html" class="brand-logo brand-logo--stacked brand-logo--${size}" aria-label="CAVORA">
        <svg width="${iconDim}" height="${iconDim}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cavGold_${size}" x1="12" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F2D7A4"/><stop offset="45%" stop-color="#D8AE70"/><stop offset="100%" stop-color="#9A692C"/>
            </linearGradient>
          </defs>
          <path d="M40.5 23C37 19.5 31.8 18.5 27 20.5C21.2 23 18.5 29 19.5 35.5C20.5 42 26 46 32.5 45.8" stroke="url(#cavGold_${size})" stroke-width="1.35" stroke-linecap="round" opacity="0.65"/>
          <path d="M44 19C39.5 14.2 32.5 12.5 25.5 15.2C17.2 18.4 12.5 26.8 13.8 36C15.1 45.4 23.2 51.5 33 51C39.2 50.7 44.2 47.6 47 43.2" stroke="url(#cavGold_${size})" stroke-width="5.2" stroke-linecap="round"/>
          <g transform="translate(43 32) rotate(22)">
            <ellipse cx="0" cy="0" rx="5.6" ry="8.5" fill="#28150E" stroke="url(#cavGold_${size})" stroke-width="1.5"/>
            <path d="M0 -7C-1.7 -2.8 1.7 2.8 0 7" stroke="url(#cavGold_${size})" stroke-width="1.3" stroke-linecap="round"/>
          </g>
        </svg>
        <div class="brand-logo__text">
          <span class="brand-logo__wordmark">CAVORA</span>
          <span class="brand-logo__tagline">
            <span class="brand-logo__line"></span>
            <span>${tagline}</span>
            <span class="brand-logo__line"></span>
          </span>
        </div>
      </a>
    `;
  }

  function showToast(msg) {
    let toast = document.getElementById('velora-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'velora-toast';
      toast.className = 'velora-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ----------------------------------------------------------------------
     Cart & Wishlist Operations
     ---------------------------------------------------------------------- */
  function addToCart(productId, variantId, qty) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;
    const variant =
      product.variants.find((v) => v.id === variantId) || product.variants[0];
    const key = `${product.id}__${variant.id}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.quantity += qty || 1;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        slug: product.slug,
        variantId: variant.id,
        variantLabel: variant.label,
        name: product.name,
        priceToman: variant.priceToman,
        priceUsd: variant.priceUsd,
        image: product.image,
        quantity: qty || 1,
      });
    }
    saveStorage('velora_cart', state.cart);
    updateHeaderBadges();
    renderCartDrawer();
    openCartDrawer();
    showToast(t({ fa: 'به سبد خرید اضافه شد', en: 'Added to shopping bag' }));
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].quantity += delta;
    if (state.cart[idx].quantity <= 0) state.cart.splice(idx, 1);
    saveStorage('velora_cart', state.cart);
    updateHeaderBadges();
    renderCartDrawer();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveStorage('velora_cart', state.cart);
    updateHeaderBadges();
    renderCartDrawer();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(t({ fa: 'از علاقه‌مندی‌ها حذف شد', en: 'Removed from wishlist' }));
    } else {
      state.wishlist.push(productId);
      showToast(t({ fa: 'به علاقه‌مندی‌ها اضافه شد', en: 'Saved to wishlist' }));
    }
    saveStorage('velora_wishlist', state.wishlist);
    updateHeaderBadges();
    renderCurrentPage();
  }

  function buildTelegramOrderText(customSingleItem) {
    const isFa = state.lang === 'fa';
    const customerName = (document.getElementById('tg-customer-name')?.value || '').trim();
    const customerPhone = (document.getElementById('tg-customer-phone')?.value || '').trim();
    const customerNote = (document.getElementById('tg-customer-note')?.value || '').trim();

    if (customSingleItem) {
      const { product, variant, qty } = customSingleItem;
      const lineTotalToman = variant.priceToman * qty;
      const lineTotalUsd = variant.priceUsd * qty;
      return isFa
        ? [
            'سلام تیم کاوورا 🍫☕',
            'سفارش مستقیم از سایت:',
            `• محصول: ${product.name.fa}`,
            `• مدل/وزن: ${variant.label.fa}`,
            `• تعداد: ${toLocalDigits(qty)}`,
            `• مبلغ کل: ${formatPrice(lineTotalToman, lineTotalUsd)}`,
          ].join('\n')
        : [
            'Hello CAVORA Boutique,',
            'Direct Order from Website:',
            `• Product: ${product.name.en}`,
            `• Variant: ${variant.label.en}`,
            `• Qty: ${qty}`,
            `• Total: ${formatPrice(lineTotalToman, lineTotalUsd)}`,
          ].join('\n');
    }

    const totalToman = state.cart.reduce((s, i) => s + i.priceToman * i.quantity, 0);
    const totalUsd = state.cart.reduce((s, i) => s + i.priceUsd * i.quantity, 0);

    const lines = isFa
      ? ['سلام تیم کاوورا 🍫☕', 'درخواست ثبت سفارش جدید از سایت:']
      : ['Hello CAVORA Boutique,', 'New Website Order:'];

    state.cart.forEach((item, idx) => {
      const subT = item.priceToman * item.quantity;
      const subU = item.priceUsd * item.quantity;
      lines.push(
        `${toLocalDigits(idx + 1)}. ${t(item.name)} (${t(item.variantLabel)}) × ${toLocalDigits(item.quantity)} — ${formatPrice(subT, subU)}`
      );
    });

    lines.push(
      isFa
        ? `جمع کل سفارش: ${formatPrice(totalToman, totalUsd)}`
        : `Order Total: ${formatPrice(totalToman, totalUsd)}`
    );

    if (customerName) lines.push(`${isFa ? 'نام' : 'Name'}: ${customerName}`);
    if (customerPhone) lines.push(`${isFa ? 'تلفن/آدرس' : 'Phone/Address'}: ${customerPhone}`);
    if (customerNote) lines.push(`${isFa ? 'یادداشت هدیه' : 'Gift Note'}: ${customerNote}`);

    return lines.join('\n');
  }

  function openTelegramWithText(text) {
    const url = `https://t.me/${DATA.telegramUsername}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ----------------------------------------------------------------------
     Header, MegaMenu, Mobile Drawer, Cart Drawer, Footer Injection
     ---------------------------------------------------------------------- */
  function renderChrome() {
    const page = document.body.dataset.page || 'home';
    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');

    if (headerEl) {
      headerEl.className = 'site-header' + (page === 'home' ? ' is-hero-transparent' : '');
      headerEl.innerHTML = `
        <div class="site-header__bar">
          <div class="container site-header__inner">
            <div class="header-group" data-close-mega>
              <button type="button" id="mobile-menu-open" class="hamburger-btn" aria-label="Menu">${ICONS.menu}</button>
              <div class="lang-switch" role="group" aria-label="Language">
                <button type="button" data-set-lang="fa" class="lang-switch__btn ${state.lang === 'fa' ? 'is-active' : ''}">FA</button>
                <button type="button" data-set-lang="en" class="lang-switch__btn ${state.lang === 'en' ? 'is-active' : ''}">EN</button>
              </div>
              <span class="header-divider"></span>
              ${brandLogoHTML('sm')}
            </div>

            <nav class="desktop-nav" aria-label="Primary Navigation">
              <a href="index.html" class="nav-link ${page === 'home' ? 'is-active' : ''}" data-close-mega>${t({ fa: 'خانه', en: 'Home' })}</a>
              <div class="nav-mega-trigger" data-mega="shop">
                <a href="products.html" class="nav-link ${page === 'products' || page === 'product' ? 'is-active' : ''}">
                  <span>${t({ fa: 'محصولات', en: 'Shop' })}</span>
                  ${ICONS.chevDown}
                </a>
              </div>
              <div class="nav-mega-trigger" data-mega="gifts">
                <a href="gifts.html" class="nav-link ${page === 'gifts' ? 'is-active' : ''}">
                  <span>${t({ fa: 'سوغات و هدایا', en: 'Souvenirs & Gifts' })}</span>
                  ${ICONS.chevDown}
                </a>
              </div>
              <a href="about.html" class="nav-link ${page === 'about' ? 'is-active' : ''}" data-close-mega>${t({ fa: 'درباره ما', en: 'About' })}</a>
              <a href="journal.html" class="nav-link ${page === 'journal' ? 'is-active' : ''}" data-close-mega>${t({ fa: 'مجله', en: 'Journal' })}</a>
              <a href="contact.html" class="nav-link ${page === 'contact' ? 'is-active' : ''}" data-close-mega>${t({ fa: 'تماس با ما', en: 'Contact' })}</a>
            </nav>

            <div class="header-group" data-close-mega>
              <form id="header-search-form" class="header-search">
                <input type="search" id="header-search-input" placeholder="${esc(t({ fa: 'جستجو در محصولات...', en: 'Search chocolates, coffee...' }))}" />
                <button type="submit" aria-label="Search">${ICONS.search}</button>
              </form>
              <a href="products.html" class="icon-btn-dark mobile-search-trigger" aria-label="Search">${ICONS.search}</a>
              <a href="products.html?wishlist=1" class="icon-btn-dark" aria-label="Wishlist">
                ${ICONS.heart}
                <span id="header-wish-badge" class="badge-count ${state.wishlist.length ? '' : 'hidden'}">${toLocalDigits(state.wishlist.length)}</span>
              </a>
              <button type="button" id="open-cart-btn" class="icon-btn-dark bag-btn" aria-label="Bag">
                ${ICONS.bag}
                <span id="header-cart-badge" class="badge-count hidden">0</span>
              </button>
            </div>
          </div>
        </div>
        <div id="mega-menu" class="mega-menu"></div>
      `;

      // Bind header listeners with smooth hover intent
      headerEl.addEventListener('mouseleave', () => scheduleMegaClose());
      headerEl.addEventListener('mouseenter', () => cancelMegaClose());
      headerEl.querySelectorAll('[data-close-mega]').forEach((el) => {
        el.addEventListener('mouseenter', () => scheduleMegaClose(90));
      });
      headerEl.querySelectorAll('[data-mega]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          cancelMegaClose();
          setMegaMenu(el.dataset.mega);
        });
      });
      document.getElementById('mega-menu')?.addEventListener('mouseenter', () => cancelMegaClose());
      headerEl.querySelectorAll('[data-set-lang]').forEach((btn) => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.setLang));
      });
      document.getElementById('mobile-menu-open')?.addEventListener('click', openMobileDrawer);
      document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
      document.getElementById('header-search-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = (document.getElementById('header-search-input')?.value || '').trim();
        window.location.href = q ? `products.html?q=${encodeURIComponent(q)}` : 'products.html';
      });
    }

    if (footerEl) {
      footerEl.className = 'site-footer';
      footerEl.innerHTML = `
        <div class="container" style="padding-top:3rem;padding-bottom:2rem;">
          <div class="footer-grid">
            <div class="footer-col-follow">
              <h3 class="footer-title">${t({ fa: 'ما را دنبال کنید', en: 'Follow Our Atelier' })}</h3>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;max-width:210px;">
                <a href="products.html?cat=coffee" style="aspect-ratio:1;border-radius:0.75rem;overflow:hidden;border:1px solid rgba(201,151,82,0.35);display:block;"><img src="assets/images/velora_specialty_coffee_1797189793757.jpg" alt="Coffee" style="width:100%;height:100%;object-fit:cover;"></a>
                <a href="products.html?cat=chocolate" style="aspect-ratio:1;border-radius:0.75rem;overflow:hidden;border:1px solid rgba(201,151,82,0.35);display:block;"><img src="assets/images/velora_luxury_chocolates_1797189793078.jpg" alt="Chocolate" style="width:100%;height:100%;object-fit:cover;"></a>
                <a href="gifts.html" style="aspect-ratio:1;border-radius:0.75rem;overflow:hidden;border:1px solid rgba(201,151,82,0.35);display:block;"><img src="assets/images/velora_gift_collection_1797189796384.jpg" alt="Gifts" style="width:100%;height:100%;object-fit:cover;"></a>
              </div>
            </div>

            <div class="footer-col-care">
              <h3 class="footer-title">${t({ fa: 'خدمات مشتریان', en: 'Customer Care' })}</h3>
              <ul class="footer-list">
                <li><a href="contact.html">${t({ fa: 'پشتیبانی و راهنما', en: 'Support & Concierge' })}</a></li>
                <li><a href="faq.html">${t({ fa: 'شرایط و قوانین', en: 'Terms & Guarantees' })}</a></li>
                <li><a href="faq.html">${t({ fa: 'سوالات متداول', en: 'FAQ' })}</a></li>
                <li><a href="https://t.me/${DATA.telegramUsername}" target="_blank" rel="noopener noreferrer">${t({ fa: 'پشتیبانی تلگرام', en: 'Telegram Concierge' })}</a></li>
              </ul>
            </div>

            <div class="footer-col-links">
              <h3 class="footer-title">${t({ fa: 'لینک‌های سریع', en: 'Quick Links' })}</h3>
              <ul class="footer-list">
                <li><a href="index.html">${t({ fa: 'خانه', en: 'Home' })}</a></li>
                <li><a href="products.html">${t({ fa: 'محصولات', en: 'Products' })}</a></li>
                <li><a href="products.html?cat=gourmet">${t({ fa: 'خوراکی‌های خاص', en: 'Gourmet Treats' })}</a></li>
                <li><a href="about.html">${t({ fa: 'درباره ما', en: 'About' })}</a></li>
                <li><a href="journal.html">${t({ fa: 'مجله', en: 'Journal' })}</a></li>
                <li><a href="contact.html">${t({ fa: 'تماس با ما', en: 'Contact' })}</a></li>
              </ul>
            </div>

            <div class="footer-col-news">
              <h3 class="footer-title">${t({ fa: 'در خبرنامه ما عضو شوید', en: 'Join the CAVORA Circle' })}</h3>
              <p style="font-size:0.75rem;color:rgba(235,211,184,0.8);margin:0 0 0.75rem;line-height:1.7;">
                ${t({ fa: 'برای دریافت جدیدترین پیشنهادها و تخفیف‌ها در خبرنامه ثبت‌نام کنید.', en: 'Receive seasonal collection invitations and exclusive tastings.' })}
              </p>
              <form id="footer-newsletter-form" style="display:flex;align-items:center;background:#3B2016;border:1px solid rgba(201,151,82,0.3);border-radius:999px;padding:4px;">
                <input type="email" id="footer-newsletter-email" required placeholder="${esc(t({ fa: 'آدرس ایمیل شما...', en: 'Your email address...' }))}" style="flex:1;min-width:0;background:transparent;border:none;color:#FFF8F0;padding:0.45rem 0.85rem;font-size:0.75rem;outline:none;">
                <button type="submit" class="btn-gold" style="padding:0.45rem 1.15rem;font-size:0.75rem;">${t({ fa: 'عضویت', en: 'Subscribe' })}</button>
              </form>
              <p id="footer-newsletter-ok" class="hidden" style="font-size:0.72rem;color:#D8AE70;margin:0.45rem 0 0;">
                ${t({ fa: '✓ عضویت شما در خبرنامه ثبت شد.', en: '✓ Welcome to the CAVORA Circle.' })}
              </p>
            </div>

            <div class="footer-col-brand">
              ${brandLogoHTML('md')}
              <div style="display:flex;gap:0.5rem;">
                <a href="https://t.me/${DATA.telegramUsername}" target="_blank" rel="noopener noreferrer" aria-label="Telegram" style="width:2rem;height:2rem;border-radius:0.5rem;border:1px solid rgba(201,151,82,0.4);background:#3B2016;color:#D8AE70;display:inline-flex;align-items:center;justify-content:center;">${ICONS.telegram}</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <p class="font-serif-brand" style="font-style:italic;font-size:1rem;color:#D8AE70;margin:0;">A Taste of Elegance</p>
              <span style="width:2.25rem;height:1px;background:rgba(201,151,82,0.4);display:inline-block;"></span>
            </div>
            <p class="footer-copyright">
              ${
                state.lang === 'fa'
                  ? '© 2026 کاوورا — تمامی حقوق محفوظ است · طراحی شده توسط شرکت <a href="https://webeta.ir" target="_blank" rel="noopener noreferrer" class="webeta-link">webeta</a>'
                  : '© 2026 CAVORA Luxury Boutique. All rights reserved · Designed by <a href="https://webeta.ir" target="_blank" rel="noopener noreferrer" class="webeta-link">webeta</a>'
              }
            </p>
          </div>
        </div>
      `;

      document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('footer-newsletter-email')?.value || '';
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
          document.getElementById('footer-newsletter-ok')?.classList.remove('hidden');
          document.getElementById('footer-newsletter-email').value = '';
        }
      });
    }

    ensureDrawersMounted();
    updateHeaderBadges();
  }

  let megaCloseTimer = null;

  function cancelMegaClose() {
    if (megaCloseTimer) {
      clearTimeout(megaCloseTimer);
      megaCloseTimer = null;
    }
  }

  function scheduleMegaClose(delay = 140) {
    cancelMegaClose();
    megaCloseTimer = setTimeout(() => {
      setMegaMenu(null);
    }, delay);
  }

  function setMegaMenu(type) {
    cancelMegaClose();
    const prevType = state.megaMenu;
    state.megaMenu = type;
    const header = document.getElementById('site-header');
    const panel = document.getElementById('mega-menu');
    if (!panel || !header) return;

    header.querySelectorAll('.nav-mega-trigger').forEach((trigger) => {
      trigger.classList.toggle('is-open', Boolean(type && trigger.dataset.mega === type));
    });

    if (!type) {
      panel.classList.remove('is-open');
      handleHeaderScroll();
      return;
    }

    if (prevType === type && panel.classList.contains('is-open')) {
      return;
    }

    const wasOpen = panel.classList.contains('is-open');
    header.classList.remove('is-hero-transparent');
    const featured =
      type === 'gifts'
        ? DATA.products.filter((p) => p.category === 'gifts' || (p.occasionTags && p.occasionTags.length)).slice(0, 2)
        : DATA.products.filter((p) => p.featured).slice(0, 2);

    const linksHTML =
      type === 'gifts'
        ? `
          <li><a href="gifts.html" class="mega-menu__link"><span>${t({ fa: 'همه پک‌های هدیه', en: 'All Luxury Gift Boxes' })}</span>${dirArrow()}</a></li>
          <li><a href="gifts.html?occasion=corporate" class="mega-menu__link"><span>${t({ fa: 'هدایای سازمانی و تشریفاتی', en: 'Corporate & Executive Gifts' })}</span>${dirArrow()}</a></li>
          <li><a href="products.html?cat=souvenirs" class="mega-menu__link"><span>${t({ fa: 'پک‌های سوغاتی ایرانی', en: 'Persian Heritage Keepsakes' })}</span>${dirArrow()}</a></li>
          <li><a href="gifts.html?type=seasonal" class="mega-menu__link"><span>${t({ fa: 'کالکشن‌های فصلی', en: 'Seasonal Collections' })}</span>${dirArrow()}</a></li>
        `
        : DATA.categories
            .map(
              (c) => `
          <li><a href="products.html?cat=${c.slug}" class="mega-menu__link"><span>${t(c.name)}</span><span style="font-size:0.72rem;color:#947963;">${t(c.shortTagline)}</span></a></li>`
            )
            .join('') +
          `<li style="padding-top:0.5rem;border-top:1px solid rgba(235,211,184,0.7);"><a href="products.html" class="mega-menu__link" style="color:#70432D;font-weight:700;font-size:0.8rem;"><span>${t({ fa: 'مشاهده کامل فروشگاه', en: 'View Complete Catalog' })}</span>${dirArrow()}</a></li>`;

    panel.innerHTML = `
      <div class="container mega-menu__grid">
        <div class="mega-menu__col-cats">
          <p class="mega-menu__label">${type === 'gifts' ? t({ fa: 'مجموعه‌های هدیه کاوورا', en: 'Curated Gifting' }) : t({ fa: 'دسته‌بندی محصولات', en: 'Browse Categories' })}</p>
          <ul class="mega-menu__list">${linksHTML}</ul>
        </div>
        <div class="mega-menu__col-feat">
          <p class="mega-menu__label">${t({ fa: 'محصولات منتخب', en: 'Featured Selections' })}</p>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;">
            ${featured
              .map(
                (p) => `
              <a href="product.html?slug=${p.slug}" style="background:rgba(247,235,221,0.65);border:1px solid #EBD3B8;border-radius:0.75rem;padding:0.65rem;display:block;">
                <div style="aspect-ratio:4/3;border-radius:0.5rem;overflow:hidden;margin-bottom:0.5rem;"><img src="${p.image}" alt="${esc(t(p.name))}" style="width:100%;height:100%;object-fit:cover;"></div>
                <div style="font-size:0.78rem;font-weight:700;color:#38251B;">${esc(t(p.name))}</div>
                <div style="font-size:0.75rem;font-weight:700;color:#70432D;margin-top:0.2rem;" class="tabular-nums">${formatPrice(p.priceToman, p.priceUsd)}</div>
              </a>`
              )
              .join('')}
          </div>
        </div>
        <div class="mega-menu__col-promo">
          <a href="${type === 'gifts' ? 'gifts.html' : 'products.html?cat=chocolate'}" style="position:relative;display:block;height:100%;min-height:200px;border-radius:1rem;overflow:hidden;background:#28150E;border:1px solid rgba(201,151,82,0.4);">
            <img src="${type === 'gifts' ? 'assets/images/velora_gift_collection_1797189796384.jpg' : 'assets/images/velora_hero_showcase_1797189793063.jpg'}" alt="Promo" style="width:100%;height:100%;object-fit:cover;opacity:0.8;">
            <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(40,21,14,0.9),transparent);"></div>
            <div style="position:absolute;inset-inline:0;bottom:0;padding:1rem;color:#FFF8F0;">
              <p style="margin:0;font-size:0.72rem;color:#D8AE70;">${type === 'gifts' ? t({ fa: 'تشریفات هدیه‌دادن', en: 'CAVORA Concierge' }) : t({ fa: 'کالکشن ویژه فصل', en: 'Seasonal Curation' })}</p>
              <p style="margin:0.2rem 0 0;font-size:0.9rem;font-weight:700;">${type === 'gifts' ? t({ fa: 'پک‌های هدیه با مهر طلایی', en: 'Wax-Sealed Gift Boxes' }) : t({ fa: 'شکلات دست‌ساز و قهوه', en: 'Atelier Chocolate & Roast' })}</p>
            </div>
          </a>
        </div>
      </div>
    `;

    if (wasOpen) {
      panel.classList.add('is-open');
    } else {
      void panel.offsetHeight;
      requestAnimationFrame(() => {
        if (state.megaMenu === type) {
          panel.classList.add('is-open');
        }
      });
    }
  }

  function ensureDrawersMounted() {
    if (!document.getElementById('velora-backdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'velora-backdrop';
      backdrop.className = 'drawer-backdrop';
      backdrop.addEventListener('click', () => {
        closeCartDrawer();
        closeMobileDrawer();
      });
      document.body.appendChild(backdrop);
    }

    if (!document.getElementById('velora-cart-drawer')) {
      const cart = document.createElement('aside');
      cart.id = 'velora-cart-drawer';
      cart.className = 'cart-drawer';
      document.body.appendChild(cart);
    }

    if (!document.getElementById('velora-mobile-drawer')) {
      const mob = document.createElement('aside');
      mob.id = 'velora-mobile-drawer';
      mob.className = 'mobile-drawer';
      document.body.appendChild(mob);
    }

    renderMobileDrawer();
    renderCartDrawer();
  }

  function renderMobileDrawer() {
    const mob = document.getElementById('velora-mobile-drawer');
    if (!mob) return;
    mob.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:1rem 1.25rem;border-bottom:1px solid rgba(201,151,82,0.25);">
        ${brandLogoHTML('sm')}
        <button type="button" id="mobile-menu-close" class="icon-btn-dark" aria-label="Close">${ICONS.close}</button>
      </div>
      <div style="padding:1.25rem;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;gap:0.5rem;margin-bottom:0.5rem;">
          <button type="button" data-mob-lang="fa" style="flex:1;padding:0.5rem;border-radius:0.5rem;border:1px solid rgba(201,151,82,0.4);font-weight:700;font-size:0.78rem;background:${state.lang === 'fa' ? '#D8AE70' : 'transparent'};color:${state.lang === 'fa' ? '#28150E' : '#FFF8F0'};">فارسی (RTL)</button>
          <button type="button" data-mob-lang="en" style="flex:1;padding:0.5rem;border-radius:0.5rem;border:1px solid rgba(201,151,82,0.4);font-weight:700;font-size:0.78rem;background:${state.lang === 'en' ? '#D8AE70' : 'transparent'};color:${state.lang === 'en' ? '#28150E' : '#FFF8F0'};">English (LTR)</button>
        </div>
        <a href="index.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'خانه', en: 'Home' })}</a>
        <a href="products.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'فروشگاه و محصولات', en: 'Shop All' })}</a>
        <a href="gifts.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'سوغات و هدایا', en: 'Souvenirs & Gifts' })}</a>
        <a href="about.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'درباره ما', en: 'About CAVORA' })}</a>
        <a href="journal.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'مجله کاوورا', en: 'Journal' })}</a>
        <a href="faq.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'سوالات متداول', en: 'FAQ' })}</a>
        <a href="contact.html" style="padding:0.65rem 0.75rem;border-radius:0.65rem;background:rgba(69,37,20,0.45);font-weight:600;">${t({ fa: 'تماس با ما', en: 'Contact Us' })}</a>
      </div>
    `;
    document.getElementById('mobile-menu-close')?.addEventListener('click', closeMobileDrawer);
    mob.querySelectorAll('[data-mob-lang]').forEach((b) =>
      b.addEventListener('click', () => {
        setLanguage(b.dataset.mobLang);
        closeMobileDrawer();
      })
    );
  }

  function renderCartDrawer() {
    const cartEl = document.getElementById('velora-cart-drawer');
    if (!cartEl) return;

    const totalToman = state.cart.reduce((s, i) => s + i.priceToman * i.quantity, 0);
    const totalUsd = state.cart.reduce((s, i) => s + i.priceUsd * i.quantity, 0);
    const totalCount = state.cart.reduce((s, i) => s + i.quantity, 0);
    const progress =
      state.lang === 'fa'
        ? Math.min(100, Math.round((totalToman / FREE_SHIP_TOMAN) * 100))
        : Math.min(100, Math.round((totalUsd / FREE_SHIP_USD) * 100));

    cartEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:1rem 1.25rem;background:#28150E;color:#FFF8F0;">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          ${ICONS.bag}
          <strong style="font-size:0.95rem;">${t({ fa: 'سبد خرید کاوورا', en: 'Shopping Bag' })}</strong>
          <span style="font-size:0.75rem;color:#D8AE70;" class="tabular-nums">(${toLocalDigits(totalCount)})</span>
        </div>
        <button type="button" id="cart-close-btn" class="icon-btn-dark" aria-label="Close">${ICONS.close}</button>
      </div>

      <div style="padding:0.75rem 1.25rem;background:#F7EBDD;border-bottom:1px solid #EBD3B8;">
        <p style="margin:0 0 0.45rem;font-size:0.75rem;color:#452514;">
          ${
            progress >= 100
              ? t({ fa: 'تبریک! ارسال رایگان شامل سفارش شما شد.', en: 'Complimentary express shipping unlocked!' })
              : t({ fa: 'ارسال رایگان برای سفارش‌های بالای ۲,۵۰۰,۰۰۰ تومان', en: 'Free express delivery on orders over $65' })
          }
        </p>
        <div style="height:6px;background:#EBD3B8;border-radius:999px;overflow:hidden;">
          <div style="height:100%;width:${progress}%;background:linear-gradient(90deg,#C99752,#D8AE70);transition:width 0.3s ease;"></div>
        </div>
      </div>

      <div style="flex:1;overflow-y:auto;padding:1rem 1.25rem;">
        ${
          state.cart.length === 0
            ? `<div style="text-align:center;padding:3rem 1rem;">
                <p style="font-size:0.95rem;font-weight:700;color:#38251B;">${t({ fa: 'سبد خرید شما خالی است', en: 'Your bag is currently empty' })}</p>
                <a href="products.html" class="btn-gold" style="margin-top:0.75rem;">${t({ fa: 'مشاهده محصولات', en: 'Explore Boutique' })}</a>
              </div>`
            : `<div style="display:flex;flex-direction:column;gap:0.75rem;">
                ${state.cart
                  .map(
                    (item) => `
                  <div style="display:flex;gap:0.75rem;background:#F7EBDD;border:1px solid #EBD3B8;border-radius:0.85rem;padding:0.65rem;">
                    <img src="${item.image}" alt="${esc(t(item.name))}" style="width:4.5rem;height:4.5rem;border-radius:0.55rem;object-fit:cover;flex-shrink:0;">
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:0.82rem;font-weight:700;color:#38251B;">${esc(t(item.name))}</div>
                      <div style="font-size:0.7rem;color:#947963;margin-top:2px;">${esc(t(item.variantLabel))}</div>
                      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.5rem;">
                        <div style="display:inline-flex;align-items:center;border:1px solid #EBD3B8;border-radius:0.5rem;background:#FFF8F0;">
                          <button type="button" data-cart-dec="${esc(item.key)}" style="border:none;background:transparent;padding:0.2rem 0.55rem;font-weight:700;">−</button>
                          <span style="font-size:0.75rem;font-weight:700;padding-inline:0.35rem;" class="tabular-nums">${toLocalDigits(item.quantity)}</span>
                          <button type="button" data-cart-inc="${esc(item.key)}" style="border:none;background:transparent;padding:0.2rem 0.55rem;font-weight:700;">+</button>
                        </div>
                        <span style="font-size:0.78rem;font-weight:700;color:#452514;" class="tabular-nums">${formatPrice(item.priceToman * item.quantity, item.priceUsd * item.quantity)}</span>
                      </div>
                    </div>
                    <button type="button" data-cart-del="${esc(item.key)}" aria-label="Remove" style="border:none;background:transparent;color:#947963;align-self:flex-start;">${ICONS.trash}</button>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>

      ${
        state.cart.length > 0
          ? `<div style="padding:1rem 1.25rem;border-top:1px solid #EBD3B8;background:#FFF8F0;display:flex;flex-direction:column;gap:0.65rem;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                <input id="tg-customer-name" class="velora-input" style="padding:0.5rem 0.7rem;font-size:0.75rem;" placeholder="${esc(t({ fa: 'نام شما (اختیاری)', en: 'Your Name' }))}">
                <input id="tg-customer-phone" class="velora-input" style="padding:0.5rem 0.7rem;font-size:0.75rem;" placeholder="${esc(t({ fa: 'شماره تماس / شهر', en: 'Phone / City' }))}">
              </div>
              <input id="tg-customer-note" class="velora-input" style="padding:0.5rem 0.7rem;font-size:0.75rem;" placeholder="${esc(t({ fa: 'متن کارت هدیه یا یادداشت...', en: 'Gift card message...' }))}">
              <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#38251B;padding-top:0.25rem;">
                <span>${t({ fa: 'جمع کل', en: 'Subtotal' })}</span>
                <span class="tabular-nums">${formatPrice(totalToman, totalUsd)}</span>
              </div>
              <button type="button" id="cart-telegram-order" class="btn-telegram" style="width:100%;">
                ${ICONS.telegram}
                <span>${t({ fa: 'ثبت سفارش فوری در تلگرام', en: 'Order Instantly via Telegram' })}</span>
              </button>
              <button type="button" id="cart-copy-order" class="btn-outline-gold" style="width:100%;font-size:0.75rem;">
                ${t({ fa: 'کپی متن فاکتور برای ارسال دستی', en: 'Copy Order Summary' })}
              </button>
            </div>`
          : ''
      }
    `;

    document.getElementById('cart-close-btn')?.addEventListener('click', closeCartDrawer);
    cartEl.querySelectorAll('[data-cart-inc]').forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.cartInc, 1))
    );
    cartEl.querySelectorAll('[data-cart-dec]').forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.cartDec, -1))
    );
    cartEl.querySelectorAll('[data-cart-del]').forEach((b) =>
      b.addEventListener('click', () => removeCartItem(b.dataset.cartDel))
    );
    document.getElementById('cart-telegram-order')?.addEventListener('click', () => {
      openTelegramWithText(buildTelegramOrderText());
    });
    document.getElementById('cart-copy-order')?.addEventListener('click', () => {
      const txt = buildTelegramOrderText();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(txt);
      }
      showToast(t({ fa: 'متن سفارش کپی شد!', en: 'Order summary copied!' }));
    });
  }

  function openCartDrawer() {
    document.getElementById('velora-backdrop')?.classList.add('is-open');
    document.getElementById('velora-cart-drawer')?.classList.add('is-open');
  }
  function closeCartDrawer() {
    document.getElementById('velora-backdrop')?.classList.remove('is-open');
    document.getElementById('velora-cart-drawer')?.classList.remove('is-open');
  }
  function openMobileDrawer() {
    document.getElementById('velora-backdrop')?.classList.add('is-open');
    document.getElementById('velora-mobile-drawer')?.classList.add('is-open');
  }
  function closeMobileDrawer() {
    document.getElementById('velora-backdrop')?.classList.remove('is-open');
    document.getElementById('velora-mobile-drawer')?.classList.remove('is-open');
  }

  function updateHeaderBadges() {
    const cartBadge = document.getElementById('header-cart-badge');
    const wishBadge = document.getElementById('header-wish-badge');
    const totalCount = state.cart.reduce((s, i) => s + i.quantity, 0);
    if (cartBadge) {
      cartBadge.textContent = toLocalDigits(totalCount);
      cartBadge.classList.toggle('hidden', totalCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = toLocalDigits(state.wishlist.length);
      wishBadge.classList.toggle('hidden', state.wishlist.length === 0);
    }
  }

  function handleHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header || document.body.dataset.page !== 'home') return;
    if (window.scrollY > 36 || state.megaMenu) {
      header.classList.remove('is-hero-transparent');
    } else {
      header.classList.add('is-hero-transparent');
    }
  }

  /* ----------------------------------------------------------------------
     Shared Card Builders
     ---------------------------------------------------------------------- */
  function productCardHTML(product) {
    const isWished = state.wishlist.includes(product.id);
    const badge = product.discountPercent
      ? state.lang === 'fa'
        ? `${toLocalDigits(product.discountPercent)}٪ تخفیف`
        : `${product.discountPercent}% OFF`
      : product.isNew
      ? t({ fa: 'جدید', en: 'New' })
      : '';

    return `
      <article class="product-card">
        ${
          badge
            ? `<span class="product-card__badge tabular-nums">${badge}</span>`
            : ''
        }
        <button type="button" class="product-card__wish ${isWished ? 'is-active' : ''}" data-wish-id="${product.id}" aria-label="Wishlist">
          ${isWished ? ICONS.heartFill : ICONS.heart}
        </button>
        <a href="product.html?slug=${product.slug}" class="product-card__media">
          <img src="${product.image}" alt="${esc(t(product.name))}" loading="lazy">
        </a>
        <div class="product-card__body">
          <a href="product.html?slug=${product.slug}" class="product-card__title">${esc(t(product.name))}</a>
          <div class="product-card__price-row tabular-nums">
            <span class="product-card__price">${formatPrice(product.priceToman, product.priceUsd)}</span>
            ${
              product.originalPriceToman
                ? `<span class="product-card__old-price">${formatPrice(product.originalPriceToman, product.originalPriceUsd)}</span>`
                : ''
            }
          </div>
          <div class="product-card__actions">
            <button type="button" class="product-card__btn" data-add-id="${product.id}">
              ${ICONS.bag}
              <span>${t({ fa: 'افزودن به سبد خرید', en: 'Add to Cart' })}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCards(root) {
    (root || document).querySelectorAll('[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.addId, null, 1));
    });
    (root || document).querySelectorAll('[data-wish-id]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.wishId));
    });
  }

  /* ----------------------------------------------------------------------
     Page Renderers
     ---------------------------------------------------------------------- */
  function renderHomePage() {
    // 1. 4 Hero Category Cards
    const catsEl = document.getElementById('home-categories');
    if (catsEl) {
      const heroCats = DATA.categories.filter((c) => c.slug !== 'gourmet');
      catsEl.innerHTML = heroCats
        .map(
          (cat) => `
        <a href="${cat.slug === 'gifts' ? 'gifts.html' : `products.html?cat=${cat.slug}`}" class="cat-card">
          <div class="cat-card__media">
            <img src="${cat.image}" alt="${esc(t(cat.name))}" loading="lazy">
            <div class="cat-card__overlay"></div>
          </div>
          <div class="cat-card__body">
            <div>
              <h3 class="cat-card__title">${esc(t(cat.name))}</h3>
              <p class="cat-card__sub">${esc(t(cat.shortTagline))}</p>
            </div>
            <span class="cat-card__arrow">${state.lang === 'fa' ? ICONS.chevLeft : ICONS.chevRight}</span>
          </div>
        </a>`
        )
        .join('');
    }

    // 2. Featured Carousel
    renderHomeCarousel();

    // 3. Journal Preview (first 3 articles)
    const journalEl = document.getElementById('home-journal-grid');
    if (journalEl) {
      journalEl.innerHTML = DATA.articles
        .slice(0, 3)
        .map(
          (art) => `
        <article class="product-card" style="text-align:start;">
          <a href="journal.html?slug=${art.slug}" class="product-card__media">
            <img src="${art.image}" alt="${esc(t(art.title))}" loading="lazy">
          </a>
          <div style="padding:1.25rem;display:flex;flex-direction:column;flex:1;">
            <div style="font-size:0.7rem;font-weight:700;color:#C99752;">${esc(t(art.categoryLabel))}</div>
            <h3 style="margin:0.35rem 0;font-size:1.05rem;font-weight:700;color:#38251B;">
              <a href="journal.html?slug=${art.slug}">${esc(t(art.title))}</a>
            </h3>
            <p style="margin:0;font-size:0.8rem;color:#70432D;line-height:1.7;">${esc(t(art.excerpt))}</p>
          </div>
        </article>`
        )
        .join('');
    }

    // 4. 3D Scroll-Driven Edge-to-Edge Hero Video (Zero-Lag All-Iframe Scrub)
    initHeroScrollVideo();

    // 5. Self-Destructing Burning Note CTA ("Shop Now")
    initHeroBurnButton();

    // Story Modal triggers (responsive video: 1 for desktop, 2 for mobile)
    const storyModal = document.getElementById('story-modal');
    const storyVideo = document.getElementById('story-modal-video');
    const DESKTOP_STORY_VIDEO = './assets/aistudio/1_6c868205.mp4';
    const MOBILE_STORY_VIDEO = './assets/aistudio/2_8d9c504a.mp4';

    const openStoryVideo = () => {
      if (!storyModal) return;
      if (storyVideo) {
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        const targetSrc = isMobile ? MOBILE_STORY_VIDEO : DESKTOP_STORY_VIDEO;
        if (storyVideo.getAttribute('src') !== targetSrc) {
          storyVideo.setAttribute('src', targetSrc);
          storyVideo.load();
        }
        storyVideo.currentTime = 0;
        storyVideo.play().catch(() => {});
      }
      storyModal.classList.add('is-open');
    };

    const closeStoryVideo = () => {
      if (!storyModal) return;
      storyModal.classList.remove('is-open');
      if (storyVideo) {
        storyVideo.pause();
      }
    };

    document.querySelector('.story-band__media')?.addEventListener('click', openStoryVideo);
    document.getElementById('close-story-modal')?.addEventListener('click', closeStoryVideo);
    storyModal?.addEventListener('click', (e) => {
      if (e.target === storyModal) closeStoryVideo();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && storyModal?.classList.contains('is-open')) {
        closeStoryVideo();
      }
    });
  }

  function initHeroBurnButton() {
    const wrap = document.getElementById('hero-burn-wrap');
    const btn = document.getElementById('hero-burn-cta');
    const canvas = document.getElementById('hero-burn-canvas');
    if (!wrap || !btn || !canvas || btn.dataset.burnInit === '1') return;
    btn.dataset.burnInit = '1';

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const PAD_X = 76;
    const PAD_TOP = 128;
    const PAD_BOTTOM = 58;
    const BURN_DURATION = 2400; // ms
    const TAIL_DURATION = 420;  // ms after full burn for final smoke/flakes before redirect

    let btnW = 0;
    let btnH = 0;
    let dpr = 1;
    let mode = 'idle'; // 'idle' | 'hover' | 'burning' | 'done'
    let burnStart = 0;
    let lastTs = 0;
    let rafId = null;
    let navigated = false;
    const smokes = [];
    const flakes = [];
    const sparks = [];

    function syncCanvasSize() {
      btnW = btn.offsetWidth || 210;
      btnH = btn.offsetHeight || 48;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = btnW + PAD_X * 2;
      const ch = btnH + PAD_TOP + PAD_BOTTOM;
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
      }
    }

    function smoothstep(a, b, x) {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    }

    function jaggedOffset(y, timeSec, ampScale) {
      return (
        (Math.sin(y * 0.27 + timeSec * 9.5) * 5.2 +
          Math.sin(y * 0.64 - timeSec * 14.0) * 3.1 +
          Math.cos(y * 1.18 + timeSec * 6.2) * 1.8) *
        ampScale
      );
    }

    function spawnSmoke(x, y, warmBias) {
      smokes.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 20,
        vy: -(24 + Math.random() * 42),
        r: 5 + Math.random() * 5,
        grow: 18 + Math.random() * 18,
        age: 0,
        life: 0.75 + Math.random() * 0.75,
        curlFreq: 1.5 + Math.random() * 2.5,
        curlPhase: Math.random() * Math.PI * 2,
        warmBias,
      });
    }

    function spawnFlake(x, y, burnSign) {
      const verts = [];
      const sides = 4 + Math.floor(Math.random() * 3);
      const baseR = 2.6 + Math.random() * 4.2;
      for (let i = 0; i < sides; i++) {
        const ang = (i / sides) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const rad = baseR * (0.55 + Math.random() * 0.65);
        verts.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad });
      }
      flakes.push({
        x,
        y,
        vx: -burnSign * (10 + Math.random() * 28) + (Math.random() - 0.5) * 18,
        vy: -18 - Math.random() * 32,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 11,
        verts,
        age: 0,
        life: 0.65 + Math.random() * 0.65,
      });
    }

    function spawnSpark(x, y) {
      sparks.push({
        x: x + (Math.random() - 0.5) * 5,
        y: y + (Math.random() - 0.5) * 5,
        vx: (Math.random() - 0.5) * 42,
        vy: -(28 + Math.random() * 58),
        size: 1.2 + Math.random() * 2.1,
        age: 0,
        life: 0.35 + Math.random() * 0.45,
      });
    }

    function updateAndDrawParticles(dt, timeSec) {
      for (let i = smokes.length - 1; i >= 0; i--) {
        const s = smokes[i];
        s.age += dt;
        if (s.age >= s.life) {
          smokes.splice(i, 1);
          continue;
        }
        const t = s.age / s.life;
        s.x += (s.vx + Math.sin(timeSec * s.curlFreq + s.curlPhase) * 16) * dt;
        s.y += s.vy * dt;
        s.vy *= 1 - 0.45 * dt;
        const radius = s.r + s.grow * Math.pow(t, 0.8);
        const alpha = Math.sin(t * Math.PI) * (0.42 + s.warmBias * 0.14);

        const grad = ctx.createRadialGradient(s.x, s.y, radius * 0.08, s.x, s.y, radius);
        const warm = Math.max(0, 1 - t * 2.5) * s.warmBias;
        const rCol = 255;
        const gCol = Math.round(252 - warm * 16);
        const bCol = Math.round(248 - warm * 38);
        grad.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(250, 248, 244, ${(alpha * 0.6).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.age += dt;
        if (f.age >= f.life) {
          flakes.splice(i, 1);
          continue;
        }
        const t = f.age / f.life;
        f.vy += 68 * dt;
        f.x += (f.vx + Math.sin(timeSec * 5 + i) * 14) * dt;
        f.y += f.vy * dt;
        f.rot += f.vRot * dt;

        const heat = Math.max(0, 1 - t * 2.5);
        const alpha = 1 - smoothstep(0.65, 1, t);

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        f.verts.forEach((v, idx) => (idx === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y)));
        ctx.closePath();
        ctx.fillStyle = heat > 0.25 ? '#2B1309' : '#261D19';
        ctx.fill();
        if (heat > 0.05) {
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = `rgba(255, ${Math.round(95 + heat * 115)}, 24, ${heat.toFixed(2)})`;
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.age += dt;
        if (sp.age >= sp.life) {
          sparks.splice(i, 1);
          continue;
        }
        const t = sp.age / sp.life;
        sp.x += (sp.vx + Math.sin(timeSec * 12 + i) * 20) * dt;
        sp.y += sp.vy * dt;
        const alpha = 1 - t;
        ctx.fillStyle = `rgba(255, ${Math.round(140 + (1 - t) * 105)}, 40, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawFlameEdgeAndClip(progress, timeSec) {
      const isRtl = document.documentElement.dir === 'rtl';
      // In RTL, "end" is left (x=0), sweeps to right (x=btnW); in LTR, "end" is right (x=btnW), sweeps to left (x=0).
      const burnSign = isRtl ? 1 : -1;
      const startX = isRtl ? -8 : btnW + 8;
      const endX = isRtl ? btnW + 10 : -10;
      const baseX = startX + (endX - startX) * progress;

      const STEPS = 20;
      const ampScale = progress <= 0.02 ? 0.35 : Math.sin(Math.min(1, progress) * Math.PI) * 1.15 + 0.35;
      const edgePts = [];

      for (let i = 0; i <= STEPS; i++) {
        const y = (i / STEPS) * btnH;
        const x = baseX + burnSign * jaggedOffset(y, timeSec, ampScale);
        edgePts.push({ x, y });
      }

      // Apply exact live jagged clip-path to the button
      const polyPts = [];
      for (let i = 0; i < edgePts.length; i++) {
        const cx = Math.max(0, Math.min(btnW, edgePts[i].x));
        polyPts.push(`${cx.toFixed(1)}px ${edgePts[i].y.toFixed(1)}px`);
      }
      if (isRtl) {
        polyPts.push(`${btnW}px ${btnH}px`, `${btnW}px 0px`);
      } else {
        polyPts.push(`0px ${btnH}px`, `0px 0px`);
      }
      btn.style.clipPath = `polygon(${polyPts.join(', ')})`;

      // Draw glowing char & jagged flames along the burning front
      const visibleEdge = edgePts.filter((pt) => pt.x >= -6 && pt.x <= btnW + 6);
      if (!visibleEdge.length) return;

      ctx.save();
      ctx.beginPath();
      ctx.rect(PAD_X - 6, PAD_TOP - 4, btnW + 12, btnH + 8);
      ctx.clip();

      // 1) Blistered charcoal rim
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      edgePts.forEach((pt, idx) => {
        const gx = PAD_X + pt.x;
        const gy = PAD_TOP + pt.y;
        idx === 0 ? ctx.moveTo(gx, gy) : ctx.lineTo(gx, gy);
      });
      ctx.lineWidth = 11;
      ctx.strokeStyle = 'rgba(22, 9, 4, 0.92)';
      ctx.stroke();

      // 2) Molten amber-orange glowing char
      ctx.shadowColor = '#FF5400';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 5.5;
      ctx.strokeStyle = '#E8590C';
      ctx.stroke();

      // 3) White-gold incandescent core
      ctx.shadowBlur = 6;
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFF3BF';
      ctx.stroke();
      ctx.restore();

      // 4) Jagged animated flame tongues outside clip
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < visibleEdge.length; i += 2) {
        const pt = visibleEdge[i];
        const fx = PAD_X + pt.x;
        const fy = PAD_TOP + pt.y;
        const fh = (14 + Math.sin(timeSec * 17 + i * 1.9) * 8 + Math.random() * 7) * (0.65 + ampScale * 0.4);
        const sway = Math.sin(timeSec * 12 + i) * 5;

        const fGrad = ctx.createLinearGradient(fx, fy + 4, fx + sway, fy - fh);
        fGrad.addColorStop(0, 'rgba(255, 80, 10, 0.92)');
        fGrad.addColorStop(0.45, 'rgba(255, 175, 45, 0.85)');
        fGrad.addColorStop(0.85, 'rgba(255, 245, 195, 0.6)');
        fGrad.addColorStop(1, 'rgba(255, 200, 90, 0)');

        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.moveTo(fx - 4.5, fy + 3);
        ctx.quadraticCurveTo(fx - 3 + sway * 0.4, fy - fh * 0.55, fx + sway, fy - fh);
        ctx.quadraticCurveTo(fx + 3 + sway * 0.4, fy - fh * 0.55, fx + 4.5, fy + 3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Spawn crumbling flakes, sparks, and rising smoke along active jagged front
      const samplePt = visibleEdge[Math.floor(Math.random() * visibleEdge.length)];
      const sx = PAD_X + samplePt.x;
      const sy = PAD_TOP + samplePt.y;
      if (Math.random() < 0.78) spawnSmoke(sx, sy - 4, 1);
      if (Math.random() < 0.85) spawnFlake(sx, sy, burnSign);
      if (Math.random() < 0.72) spawnSpark(sx, sy);
    }

    function frame(ts) {
      rafId = null;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      const timeSec = ts / 1000;

      syncCanvasSize();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      if (mode === 'hover') {
        const isRtl = document.documentElement.dir === 'rtl';
        const sx = PAD_X + (isRtl ? 4 : btnW - 4);
        const sy = PAD_TOP + btnH * 0.5;
        if (Math.random() < 0.25) spawnSmoke(sx, sy - 6, 0.6);
        if (Math.random() < 0.18) spawnSpark(sx, sy);

        // Subtle glowing corner spark
        const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, 14);
        g.addColorStop(0, 'rgba(255, 235, 175, 0.95)');
        g.addColorStop(0.4, 'rgba(255, 110, 20, 0.65)');
        g.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'burning') {
        const elapsed = ts - burnStart;
        const burnP = Math.min(1, elapsed / BURN_DURATION);

        if (burnP < 1) {
          drawFlameEdgeAndClip(burnP, timeSec);
        } else {
          btn.classList.add('is-burned');
          btn.style.clipPath = 'polygon(0 0, 0 0, 0 0)';
        }

        if (elapsed >= BURN_DURATION + TAIL_DURATION && !navigated) {
          navigated = true;
          mode = 'done';
          window.location.href = btn.getAttribute('href') || 'products.html';
          return;
        }
      }

      updateAndDrawParticles(dt, timeSec);

      if (mode === 'hover' || mode === 'burning' || smokes.length || flakes.length || sparks.length) {
        rafId = requestAnimationFrame(frame);
      } else {
        lastTs = 0;
      }
    }

    function ensureLoop() {
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    function resetBurn() {
      mode = 'idle';
      navigated = false;
      burnStart = 0;
      smokes.length = 0;
      flakes.length = 0;
      sparks.length = 0;
      btn.classList.remove('is-burning', 'is-burned');
      btn.style.clipPath = '';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    btn.addEventListener('mouseenter', () => {
      if (mode === 'idle') {
        mode = 'hover';
        ensureLoop();
      }
    });

    btn.addEventListener('mouseleave', () => {
      if (mode === 'hover') {
        mode = 'idle';
      }
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (mode === 'burning') {
        if (!navigated) {
          navigated = true;
          window.location.href = btn.getAttribute('href') || 'products.html';
        }
        return;
      }
      mode = 'burning';
      syncCanvasSize();
      burnStart = performance.now();
      btn.classList.add('is-burning');
      const isRtl = document.documentElement.dir === 'rtl';
      const igniteX = PAD_X + (isRtl ? 4 : btnW - 4);
      for (let i = 0; i < 10; i++) {
        spawnSpark(igniteX, PAD_TOP + Math.random() * btnH);
        spawnSmoke(igniteX, PAD_TOP + Math.random() * btnH, 1);
      }
      ensureLoop();
    });

    window.addEventListener('pageshow', () => {
      resetBurn();
    });
  }

  function initHeroScrollVideo() {
    const runway = document.getElementById('hero-scroll-runway');
    const sticky = runway?.querySelector('.hero-home__inner');
    const stageEl = document.getElementById('hero-3d-stage');
    const contentEl = document.getElementById('hero-3d-content');
    const videoEl = document.getElementById('hero-scroll-video');
    if (!runway || !sticky || !stageEl || !videoEl || runway.dataset.heroInit === '1') return;
    runway.dataset.heroInit = '1';

    const DESKTOP_HERO = {
      src: './assets/aistudio/Hero_8f41408d.mp4',
      poster: './assets/aistudio/Hero_poster.jpg',
    };
    const MOBILE_HERO = {
      src: './assets/aistudio/hero2_579b6ade.mp4',
      poster: './assets/aistudio/hero2_poster.jpg',
    };

    const blobCache = {};
    let activeKey = null;
    let targetProgress = 0;
    let smoothProgress = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let rafId = null;

    videoEl.autoplay = false;
    videoEl.loop = false;
    videoEl.muted = true;
    videoEl.pause();

    function computeProgress() {
      const stickyH = sticky.offsetHeight || window.innerHeight;
      const maxScroll = Math.max(1, runway.offsetHeight - stickyH);
      const rect = runway.getBoundingClientRect();
      targetProgress = Math.max(0, Math.min(1, -rect.top / maxScroll));
    }

    function applyTransformsAndScrub() {
      const arc = Math.sin(smoothProgress * Math.PI);
      const yawWave = Math.sin(smoothProgress * Math.PI * 2);

      const scale = 1.0 + arc * 0.05;
      const rotX = arc * 2.8 + smoothMouseY * -1.4;
      const rotY = yawWave * 2.2 + smoothMouseX * 2.0;
      const translateY = arc * -6;

      stageEl.style.transform = `perspective(1200px) translate3d(0, ${translateY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

      if (contentEl) {
        const textY = arc * -16;
        const textScale = 1 + arc * 0.025;
        contentEl.style.transform = `translate3d(${(smoothMouseX * -10).toFixed(2)}px, ${textY.toFixed(2)}px, 0) scale(${textScale.toFixed(4)})`;
        contentEl.style.opacity = '1';
      }

      let needsVideoCatchup = false;
      if (videoEl.readyState >= 1 && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        const maxT = Math.max(0, videoEl.duration - 0.04);
        const desiredTime = Math.min(maxT, Math.max(0, smoothProgress * maxT));
        const diff = Math.abs(videoEl.currentTime - desiredTime);
        if (diff > 0.014) {
          if (!videoEl.seeking) {
            videoEl.currentTime = desiredTime;
          } else {
            needsVideoCatchup = true;
          }
        }
      }
      return needsVideoCatchup;
    }

    function tick() {
      rafId = null;
      smoothProgress += (targetProgress - smoothProgress) * 0.14;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.08;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.08;

      if (Math.abs(targetProgress - smoothProgress) < 0.0003) smoothProgress = targetProgress;
      if (Math.abs(targetMouseX - smoothMouseX) < 0.0005) smoothMouseX = targetMouseX;
      if (Math.abs(targetMouseY - smoothMouseY) < 0.0005) smoothMouseY = targetMouseY;

      const needsVideoCatchup = applyTransformsAndScrub();

      const stillMoving =
        Math.abs(targetProgress - smoothProgress) > 0.0003 ||
        Math.abs(targetMouseX - smoothMouseX) > 0.0005 ||
        Math.abs(targetMouseY - smoothMouseY) > 0.0005 ||
        needsVideoCatchup;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function scheduleTick() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    async function loadResponsiveHeroSource() {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const key = isMobile ? 'mobile' : 'desktop';
      if (key === activeKey) return;
      activeKey = key;

      const asset = isMobile ? MOBILE_HERO : DESKTOP_HERO;
      videoEl.setAttribute('poster', asset.poster);

      try {
        if (!blobCache[asset.src]) {
          const resp = await fetch(asset.src);
          if (!resp.ok) throw new Error('fetch failed');
          const blob = await resp.blob();
          blobCache[asset.src] = URL.createObjectURL(blob);
        }
        if (activeKey === key) {
          videoEl.src = blobCache[asset.src];
          videoEl.pause();
          videoEl.load();
        }
      } catch (_) {
        if (activeKey === key) {
          videoEl.src = asset.src;
          videoEl.pause();
          videoEl.load();
        }
      }
    }

    videoEl.addEventListener('loadedmetadata', () => {
      videoEl.pause();
      computeProgress();
      smoothProgress = targetProgress;
      applyTransformsAndScrub();
      scheduleTick();
    });

    videoEl.addEventListener('seeked', () => {
      scheduleTick();
    });

    window.addEventListener(
      'scroll',
      () => {
        computeProgress();
        scheduleTick();
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        loadResponsiveHeroSource();
        computeProgress();
        scheduleTick();
      },
      { passive: true }
    );

    sticky.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = sticky.getBoundingClientRect();
        targetMouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        targetMouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        scheduleTick();
      },
      { passive: true }
    );

    sticky.addEventListener('pointerleave', () => {
      targetMouseX = 0;
      targetMouseY = 0;
      scheduleTick();
    });

    computeProgress();
    smoothProgress = targetProgress;
    applyTransformsAndScrub();
    loadResponsiveHeroSource();
  }

  function renderHomeCarousel() {
    const gridEl = document.getElementById('home-featured-grid');
    const dotsEl = document.getElementById('home-carousel-dots');
    if (!gridEl) return;

    const featured = DATA.products.filter((p) => p.featured);
    const perPage = 4;
    const totalPages = Math.max(1, Math.ceil(featured.length / perPage));
    if (state.carouselPage >= totalPages) state.carouselPage = 0;

    const slice = featured.slice(state.carouselPage * perPage, state.carouselPage * perPage + perPage);
    gridEl.innerHTML = slice.map(productCardHTML).join('');
    bindProductCards(gridEl);

    if (dotsEl) {
      dotsEl.innerHTML = Array.from({ length: totalPages })
        .map(
          (_, idx) =>
            `<button type="button" class="carousel-dot ${idx === state.carouselPage ? 'is-active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
        )
        .join('');
      dotsEl.querySelectorAll('[data-dot]').forEach((b) =>
        b.addEventListener('click', () => {
          state.carouselPage = Number(b.dataset.dot);
          renderHomeCarousel();
        })
      );
    }

    document.getElementById('carousel-prev')?.addEventListener('click', () => {
      state.carouselPage = (state.carouselPage - 1 + totalPages) % totalPages;
      renderHomeCarousel();
    });
    document.getElementById('carousel-next')?.addEventListener('click', () => {
      state.carouselPage = (state.carouselPage + 1) % totalPages;
      renderHomeCarousel();
    });
  }

  function renderProductsPage() {
    const params = new URLSearchParams(window.location.search);
    if (!state._shopParamsInit) {
      state.shopFilters.category = params.get('cat') || 'all';
      state.shopFilters.search = params.get('q') || '';
      state.shopFilters.wishlistOnly = params.get('wishlist') === '1';
      state._shopParamsInit = true;
    }

    // Dynamic Hero based on selected category
    const activeCat = DATA.categories.find((c) => c.slug === state.shopFilters.category);
    const heroImg = document.getElementById('shop-hero-img');
    const heroTitle = document.getElementById('shop-hero-title');
    const heroSub = document.getElementById('shop-hero-sub');
    const heroCrumb = document.getElementById('shop-hero-crumb');
    if (heroImg && heroTitle && heroSub) {
      if (state.shopFilters.wishlistOnly) {
        heroImg.src = 'assets/images/velora_shop_boutique_banner_1797192473996.jpg';
        heroTitle.textContent = t({ fa: 'علاقه‌مندی‌های شما', en: 'Your Saved Selection' });
        heroSub.textContent = t({ fa: 'مجموعه محصولاتی که برای خرید بعدی یا هدیه نشان کرده‌اید.', en: 'Items saved for your next celebration.' });
      } else if (activeCat) {
        heroImg.src = activeCat.heroImage;
        heroTitle.textContent = t(activeCat.heroTitle);
        heroSub.textContent = t(activeCat.heroSubtitle);
        if (heroCrumb) heroCrumb.textContent = t(activeCat.name);
      } else {
        heroImg.src = 'assets/images/velora_shop_boutique_banner_1797192473996.jpg';
        heroTitle.textContent = t({ fa: 'کلکسیون کامل فروشگاه کاوورا', en: 'The CAVORA Boutique Collection' });
        heroSub.textContent = t({
          fa: 'مجموعه‌ای دست‌چین از شکلات‌های دست‌ساز تک‌خاستگاه، قهوه‌های تخصصی برشته‌شده، سوغاتی‌های اصیل ایرانی و پک‌های هدیه تشریفاتی.',
          en: 'Explore single-origin chocolates, small-batch roasted coffee, artisan Iranian keepsakes, and bespoke gift hampers.',
        });
        if (heroCrumb) heroCrumb.textContent = t({ fa: 'فروشگاه', en: 'Shop' });
      }
    }

    // Populate Category Filter Buttons
    const catListEl = document.getElementById('filter-cat-list');
    if (catListEl) {
      const items = [
        { slug: 'all', name: { fa: 'همه دسته‌ها', en: 'All Categories' } },
        ...DATA.categories,
      ];
      catListEl.innerHTML = items
        .map(
          (c) => `
        <button type="button" data-fcat="${c.slug}" class="chip-btn ${state.shopFilters.category === c.slug && !state.shopFilters.wishlistOnly ? 'is-active' : ''}" style="justify-content:flex-start;width:100%;">
          ${esc(t(c.name))}
        </button>`
        )
        .join('');
      catListEl.querySelectorAll('[data-fcat]').forEach((b) =>
        b.addEventListener('click', () => {
          state.shopFilters.wishlistOnly = false;
          state.shopFilters.category = b.dataset.fcat;
          renderProductsPage();
        })
      );
    }

    // Bind Search & Sort & Price & Rating
    const searchInput = document.getElementById('shop-search-input');
    if (searchInput && searchInput.value !== state.shopFilters.search) {
      searchInput.value = state.shopFilters.search;
    }

    // Filter Products
    let list = DATA.products.filter((p) => {
      if (state.shopFilters.wishlistOnly && !state.wishlist.includes(p.id)) return false;
      if (!state.shopFilters.wishlistOnly && state.shopFilters.category !== 'all' && p.category !== state.shopFilters.category) return false;
      if (state.shopFilters.inStockOnly && !p.inStock) return false;
      if (state.shopFilters.minRating > 0 && p.rating < state.shopFilters.minRating) return false;
      if (state.shopFilters.priceRange === 'under2' && p.priceToman >= 2000000) return false;
      if (state.shopFilters.priceRange === '2to3' && (p.priceToman < 2000000 || p.priceToman > 3000000)) return false;
      if (state.shopFilters.priceRange === 'over3' && p.priceToman <= 3000000) return false;
      if (state.shopFilters.search.trim()) {
        const q = state.shopFilters.search.trim().toLowerCase();
        const hay = `${p.name.fa} ${p.name.en} ${p.shortDesc.fa} ${p.shortDesc.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.shopFilters.sortBy === 'price-asc') list.sort((a, b) => a.priceToman - b.priceToman);
    else if (state.shopFilters.sortBy === 'price-desc') list.sort((a, b) => b.priceToman - a.priceToman);
    else if (state.shopFilters.sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured));

    const countEl = document.getElementById('shop-result-count');
    if (countEl) {
      countEl.textContent =
        state.lang === 'fa'
          ? `نمایش ${toLocalDigits(list.length)} محصول`
          : `Showing ${list.length} curated items`;
    }

    const gridEl = document.getElementById('shop-products-grid');
    if (gridEl) {
      gridEl.innerHTML =
        list.length > 0
          ? list.map(productCardHTML).join('')
          : `<div style="grid-column:1/-1;text-align:center;padding:3rem;background:#FFF8F0;border:1px solid #EBD3B8;border-radius:1rem;">
              <p style="font-weight:700;color:#38251B;">${t({ fa: 'محصولی با این فیلتر یافت نشد.', en: 'No products match your selection.' })}</p>
              <button type="button" id="empty-reset-btn" class="btn-gold" style="margin-top:0.75rem;">${t({ fa: 'نمایش همه محصولات', en: 'Reset Filters' })}</button>
            </div>`;
      bindProductCards(gridEl);
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetShopFilters);
    }

    // Highlight rating buttons
    document.querySelectorAll('[data-frating]').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.frating) === state.shopFilters.minRating);
    });
    document.querySelectorAll('[data-fprice]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.fprice === state.shopFilters.priceRange);
    });
  }

  function resetShopFilters() {
    state.shopFilters = {
      category: 'all',
      search: '',
      priceRange: 'all',
      inStockOnly: false,
      minRating: 0,
      sortBy: 'featured',
      wishlistOnly: false,
    };
    renderProductsPage();
  }

  function bindShopStaticControls() {
    document.getElementById('shop-search-input')?.addEventListener('input', (e) => {
      state.shopFilters.search = e.target.value;
      renderProductsPage();
    });
    document.getElementById('shop-sort-select')?.addEventListener('change', (e) => {
      state.shopFilters.sortBy = e.target.value;
      renderProductsPage();
    });
    document.querySelectorAll('[data-fprice]').forEach((b) =>
      b.addEventListener('click', () => {
        state.shopFilters.priceRange = b.dataset.fprice;
        renderProductsPage();
      })
    );
    document.querySelectorAll('[data-frating]').forEach((b) =>
      b.addEventListener('click', () => {
        state.shopFilters.minRating = Number(b.dataset.frating);
        renderProductsPage();
      })
    );
    document.getElementById('shop-reset-btn')?.addEventListener('click', resetShopFilters);
    document.getElementById('toggle-mobile-filters')?.addEventListener('click', () => {
      document.getElementById('shop-sidebar-panel')?.classList.toggle('hidden');
    });
  }

  function renderProductDetailsPage() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = DATA.products.find((p) => p.slug === slug) || DATA.products[0];
    if (!state.selectedVariantId || !product.variants.some((v) => v.id === state.selectedVariantId)) {
      state.selectedVariantId = product.variants[0].id;
    }
    const activeVariant = product.variants.find((v) => v.id === state.selectedVariantId) || product.variants[0];
    const isWished = state.wishlist.includes(product.id);
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

    const root = document.getElementById('product-detail-root');
    if (!root) return;

    root.innerHTML = `
      <div class="breadcrumbs">
        <a href="index.html">${t({ fa: 'خانه', en: 'Home' })}</a>
        <span>/</span>
        <a href="products.html">${t({ fa: 'فروشگاه', en: 'Shop' })}</a>
        <span>/</span>
        <span style="color:#38251B;font-weight:700;">${esc(t(product.name))}</span>
      </div>

      <div style="display:grid;grid-template-columns:1fr;gap:2.5rem;margin-top:1rem;" class="product-detail-grid">
        <div>
          <div style="aspect-ratio:4/3;border-radius:1.25rem;overflow:hidden;border:1px solid #EBD3B8;background:#FFF8F0;">
            <img id="pd-main-img" src="${gallery[0]}" alt="${esc(t(product.name))}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          ${
            gallery.length > 1
              ? `<div style="display:flex;gap:0.75rem;margin-top:0.85rem;">
                  ${gallery
                    .map(
                      (src, idx) => `
                    <button type="button" data-pd-thumb="${src}" style="width:4.75rem;height:3.75rem;padding:0;border-radius:0.65rem;overflow:hidden;border:2px solid ${idx === 0 ? '#C99752' : '#EBD3B8'};background:#FFF8F0;">
                      <img src="${src}" alt="Thumb ${idx + 1}" style="width:100%;height:100%;object-fit:cover;">
                    </button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div style="display:flex;flex-direction:column;gap:1.15rem;">
          <div>
            <span style="font-size:0.75rem;font-weight:700;color:#C99752;">${esc(product.brand)}</span>
            <h1 class="font-editorial" style="margin:0.25rem 0 0;font-size:2rem;font-weight:800;color:#38251B;">${esc(t(product.name))}</h1>
            <p style="margin:0.5rem 0 0;font-size:0.9rem;color:#70432D;line-height:1.7;">${esc(t(product.shortDesc))}</p>
          </div>

          <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.8rem;color:#70432D;" class="tabular-nums">
            ${ICONS.star}
            <strong>${toLocalDigits(product.rating)}</strong>
            <span>(${toLocalDigits(product.reviewCount)} ${t({ fa: 'دیدگاه', en: 'reviews' })})</span>
          </div>

          <div style="font-size:1.55rem;font-weight:800;color:#452514;" class="tabular-nums">
            ${formatPrice(activeVariant.priceToman, activeVariant.priceUsd)}
          </div>

          <div>
            <p style="margin:0 0 0.5rem;font-size:0.8rem;font-weight:700;color:#38251B;">${t({ fa: 'انتخاب بسته‌بندی / وزن:', en: 'Select Option:' })}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${product.variants
                .map(
                  (v) => `
                <button type="button" data-pd-var="${v.id}" class="chip-btn ${v.id === activeVariant.id ? 'is-active' : ''}">
                  ${esc(t(v.label))}
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;padding-top:0.5rem;">
            <div style="display:inline-flex;align-items:center;border:1px solid #EBD3B8;border-radius:0.75rem;background:#FFF8F0;padding:0.2rem;">
              <button type="button" id="pd-qty-dec" style="border:none;background:transparent;padding:0.45rem 0.8rem;font-weight:800;">−</button>
              <span id="pd-qty-val" style="min-width:2rem;text-align:center;font-weight:700;" class="tabular-nums">${toLocalDigits(state.productQty)}</span>
              <button type="button" id="pd-qty-inc" style="border:none;background:transparent;padding:0.45rem 0.8rem;font-weight:800;">+</button>
            </div>

            <button type="button" id="pd-add-cart" class="btn-gold" style="flex:1;min-width:180px;">
              ${ICONS.bag}
              <span>${t({ fa: 'افزودن به سبد خرید', en: 'Add to Shopping Bag' })}</span>
            </button>

            <button type="button" id="pd-wish-btn" class="btn-outline-gold" style="padding:0.72rem;" aria-label="Wishlist">
              ${isWished ? ICONS.heartFill : ICONS.heart}
            </button>
          </div>

          <button type="button" id="pd-telegram-btn" class="btn-telegram" style="width:100%;">
            ${ICONS.telegram}
            <span>${t({ fa: 'سفارش مستقیم و سریع در تلگرام', en: 'Direct Order via Telegram' })}</span>
          </button>

          <div style="margin-top:0.75rem;background:#FFF8F0;border:1px solid #EBD3B8;border-radius:1rem;padding:1.25rem;">
            <div style="display:flex;gap:1rem;border-bottom:1px solid #EBD3B8;padding-bottom:0.65rem;margin-bottom:0.85rem;">
              <button type="button" data-pd-tab="desc" style="border:none;background:transparent;font-weight:700;font-size:0.85rem;color:${state.activeProductTab === 'desc' ? '#452514' : '#947963'};border-bottom:${state.activeProductTab === 'desc' ? '2px solid #C99752' : 'none'};padding-bottom:0.3rem;">${t({ fa: 'توضیحات', en: 'Description' })}</button>
              <button type="button" data-pd-tab="specs" style="border:none;background:transparent;font-weight:700;font-size:0.85rem;color:${state.activeProductTab === 'specs' ? '#452514' : '#947963'};border-bottom:${state.activeProductTab === 'specs' ? '2px solid #C99752' : 'none'};padding-bottom:0.3rem;">${t({ fa: 'ترکیبات و مشخصات', en: 'Ingredients & Specs' })}</button>
            </div>
            ${
              state.activeProductTab === 'desc'
                ? `<p style="margin:0;font-size:0.875rem;color:#70432D;line-height:1.8;">${esc(t(product.fullDesc))}</p>`
                : `<div style="font-size:0.84rem;color:#70432D;line-height:1.8;">
                    <p style="margin:0 0 0.75rem;"><strong>${t({ fa: 'ترکیبات:', en: 'Ingredients:' })}</strong> ${esc(t(product.ingredients))}</p>
                    ${(product.specs || [])
                      .map(
                        (s) => `<div style="display:flex;justify-content:space-between;padding-block:0.3rem;border-top:1px dashed #EBD3B8;"><span>${esc(t(s.label))}</span><strong>${esc(t(s.value))}</strong></div>`
                      )
                      .join('')}
                  </div>`
            }
          </div>
        </div>
      </div>

      <div style="margin-top:3.5rem;">
        <h2 class="font-editorial" style="font-size:1.65rem;font-weight:700;color:#38251B;margin-bottom:1.25rem;">${t({ fa: 'محصولات مشابه کاوورا', en: 'You May Also Delight In' })}</h2>
        <div id="pd-related-grid" class="grid-4">
          ${DATA.products.filter((p) => p.id !== product.id).slice(0, 4).map(productCardHTML).join('')}
        </div>
      </div>
    `;

    // Add 2-col responsive rule for product-detail-grid
    const styleGrid = root.querySelector('.product-detail-grid');
    if (styleGrid && window.innerWidth >= 1024) {
      styleGrid.style.gridTemplateColumns = '1.05fr 1fr';
    }

    root.querySelectorAll('[data-pd-thumb]').forEach((b) =>
      b.addEventListener('click', () => {
        document.getElementById('pd-main-img').src = b.dataset.pdThumb;
      })
    );
    root.querySelectorAll('[data-pd-var]').forEach((b) =>
      b.addEventListener('click', () => {
        state.selectedVariantId = b.dataset.pdVar;
        renderProductDetailsPage();
      })
    );
    root.querySelectorAll('[data-pd-tab]').forEach((b) =>
      b.addEventListener('click', () => {
        state.activeProductTab = b.dataset.pdTab;
        renderProductDetailsPage();
      })
    );
    document.getElementById('pd-qty-inc')?.addEventListener('click', () => {
      state.productQty += 1;
      document.getElementById('pd-qty-val').textContent = toLocalDigits(state.productQty);
    });
    document.getElementById('pd-qty-dec')?.addEventListener('click', () => {
      state.productQty = Math.max(1, state.productQty - 1);
      document.getElementById('pd-qty-val').textContent = toLocalDigits(state.productQty);
    });
    document.getElementById('pd-add-cart')?.addEventListener('click', () => {
      addToCart(product.id, activeVariant.id, state.productQty);
    });
    document.getElementById('pd-wish-btn')?.addEventListener('click', () => {
      toggleWishlist(product.id);
    });
    document.getElementById('pd-telegram-btn')?.addEventListener('click', () => {
      openTelegramWithText(buildTelegramOrderText({ product, variant: activeVariant, qty: state.productQty }));
    });
    bindProductCards(document.getElementById('pd-related-grid'));
  }

  function renderGiftsPage() {
    const params = new URLSearchParams(window.location.search);
    if (!state._giftsInit) {
      state.giftFilters.occasion = params.get('occasion') || 'all';
      state.giftFilters.giftType = params.get('type') || 'all';
      state._giftsInit = true;
    }

    const occSel = document.getElementById('gift-occasion');
    const recSel = document.getElementById('gift-recipient');
    const typeSel = document.getElementById('gift-type');
    const budSel = document.getElementById('gift-budget');
    if (occSel) occSel.value = state.giftFilters.occasion;
    if (recSel) recSel.value = state.giftFilters.recipient;
    if (typeSel) typeSel.value = state.giftFilters.giftType;
    if (budSel) budSel.value = state.giftFilters.budget;

    const gifts = DATA.products.filter((p) => {
      const isGiftCapable = p.category === 'gifts' || (p.occasionTags && p.occasionTags.length > 0);
      if (!isGiftCapable) return false;
      if (state.giftFilters.occasion !== 'all' && !(p.occasionTags || []).includes(state.giftFilters.occasion)) return false;
      if (state.giftFilters.recipient !== 'all' && !(p.recipientTags || []).includes(state.giftFilters.recipient)) return false;
      if (state.giftFilters.giftType !== 'all' && p.giftType !== state.giftFilters.giftType) return false;
      if (state.giftFilters.budget === 'under3' && p.priceToman >= 3000000) return false;
      if (state.giftFilters.budget === 'over3' && p.priceToman < 3000000) return false;
      return true;
    });

    const grid = document.getElementById('gifts-grid');
    if (grid) {
      grid.innerHTML = gifts.length
        ? gifts.map(productCardHTML).join('')
        : `<p style="grid-column:1/-1;text-align:center;color:#70432D;">${t({ fa: 'پک هدیه‌ای با این فیلتر یافت نشد.', en: 'No gift hampers match your filter.' })}</p>`;
      bindProductCards(grid);
    }
  }

  function bindGiftsStaticControls() {
    ['gift-occasion', 'gift-recipient', 'gift-type', 'gift-budget'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', (e) => {
        const keyMap = {
          'gift-occasion': 'occasion',
          'gift-recipient': 'recipient',
          'gift-type': 'giftType',
          'gift-budget': 'budget',
        };
        state.giftFilters[keyMap[id]] = e.target.value;
        renderGiftsPage();
      });
    });
    document.getElementById('gifts-reset-btn')?.addEventListener('click', () => {
      state.giftFilters = { occasion: 'all', recipient: 'all', giftType: 'all', budget: 'all' };
      renderGiftsPage();
    });
    document.getElementById('corporate-gift-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('corporate-gift-ok')?.classList.remove('hidden');
      e.target.reset();
    });
    document.getElementById('corporate-telegram-btn')?.addEventListener('click', () => {
      const comp = document.getElementById('corp-company')?.value || '';
      const qty = document.getElementById('corp-qty')?.value || '25';
      const msg =
        state.lang === 'fa'
          ? `سلام تیم سازمانی کاوورا 🎁\nدرخواست مشاوره سفارش سازمانی:\nشرکت/مجموعه: ${comp || 'مشخص نشده'}\nتعداد تقریبی پک: ${qty}`
          : `Hello CAVORA Corporate Concierge,\nInquiry from: ${comp || 'Company'}\nEstimated Boxes: ${qty}`;
      openTelegramWithText(msg);
    });
  }

  function renderContactStaticControls() {
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('c-name')?.value || '').trim();
      const email = (document.getElementById('c-email')?.value || '').trim();
      const msg = (document.getElementById('c-msg')?.value || '').trim();
      const errEl = document.getElementById('c-err');
      const okEl = document.getElementById('c-ok');
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 6) {
        errEl?.classList.remove('hidden');
        okEl?.classList.add('hidden');
        return;
      }
      errEl?.classList.add('hidden');
      okEl?.classList.remove('hidden');
      e.target.reset();
    });

    document.getElementById('contact-telegram-btn')?.addEventListener('click', () => {
      const name = (document.getElementById('c-name')?.value || '').trim();
      const subj = (document.getElementById('c-subject')?.value || '').trim();
      const msg = (document.getElementById('c-msg')?.value || '').trim();
      const text =
        state.lang === 'fa'
          ? `سلام پشتیبانی کاوورا 🍫\nنام: ${name || '-'}\nموضوع: ${subj || 'مشاوره و سفارش'}\nپیام: ${msg || 'سلام، برای سفارش راهنمایی می‌خواهم.'}`
          : `Hello CAVORA Support,\nName: ${name || '-'}\nSubject: ${subj || 'Inquiry'}\nMessage: ${msg || 'Hello!'}`;
      openTelegramWithText(text);
    });
  }

  function renderJournalPage() {
    const grid = document.getElementById('journal-grid');
    if (!grid) return;
    grid.innerHTML = DATA.articles
      .map(
        (art) => `
      <article class="product-card" style="text-align:start;">
        <div class="product-card__media" style="cursor:pointer;" data-open-art="${art.slug}">
          <img src="${art.image}" alt="${esc(t(art.title))}" loading="lazy">
        </div>
        <div style="padding:1.25rem;display:flex;flex-direction:column;flex:1;">
          <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#C99752;font-weight:700;">
            <span>${esc(t(art.categoryLabel))}</span>
            <span style="color:#947963;">${esc(t(art.readingTime))}</span>
          </div>
          <h2 style="margin:0.45rem 0;font-size:1.1rem;font-weight:700;color:#38251B;">${esc(t(art.title))}</h2>
          <p style="margin:0 0 1rem;font-size:0.82rem;color:#70432D;line-height:1.7;">${esc(t(art.excerpt))}</p>
          <button type="button" data-open-art="${art.slug}" class="btn-outline-gold" style="margin-top:auto;">
            <span>${t({ fa: 'مطالعه مقاله', en: 'Read Article' })}</span>
            ${dirArrow()}
          </button>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('[data-open-art]').forEach((b) =>
      b.addEventListener('click', () => openArticleModal(b.dataset.openArt))
    );

    const slugParam = new URLSearchParams(window.location.search).get('slug');
    if (slugParam) openArticleModal(slugParam);
  }

  function openArticleModal(slug) {
    const art = DATA.articles.find((a) => a.slug === slug);
    const modal = document.getElementById('article-modal');
    const body = document.getElementById('article-modal-body');
    if (!art || !modal || !body) return;

    const paras = art.body[state.lang] || art.body.fa;
    body.innerHTML = `
      <img src="${art.image}" alt="${esc(t(art.title))}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:1rem;margin-bottom:1.25rem;">
      <span style="font-size:0.75rem;font-weight:700;color:#C99752;">${esc(t(art.categoryLabel))} · ${esc(t(art.publishedAt))}</span>
      <h2 class="font-editorial" style="margin:0.4rem 0 1rem;font-size:1.65rem;font-weight:800;color:#38251B;">${esc(t(art.title))}</h2>
      ${paras.map((p) => `<p style="font-size:0.92rem;color:#38251B;line-height:1.9;margin:0 0 1rem;">${esc(p)}</p>`).join('')}
      <p style="font-size:0.78rem;color:#947963;margin:1rem 0 0;">${t({ fa: 'نویسنده:', en: 'Author:' })} ${esc(t(art.author))}</p>
    `;
    modal.classList.add('is-open');
    document.getElementById('close-article-modal')?.addEventListener('click', () => {
      modal.classList.remove('is-open');
    });
  }

  function renderFaqPage() {
    const listEl = document.getElementById('faq-list');
    if (!listEl) return;
    const filtered =
      state.faqCategory === 'all'
        ? DATA.faqs
        : DATA.faqs.filter((f) => f.category === state.faqCategory);

    listEl.innerHTML = filtered
      .map(
        (item, idx) => `
      <div style="background:#FFF8F0;border:1px solid #EBD3B8;border-radius:1rem;overflow:hidden;">
        <button type="button" data-faq-toggle="${idx}" style="width:100%;border:none;background:transparent;padding:1.1rem 1.25rem;display:flex;align-items:center;justify-content:space-between;text-align:start;font-weight:700;font-size:0.95rem;color:#38251B;">
          <span>${esc(t(item.question))}</span>
          <span style="color:#C99752;">${ICONS.chevDown}</span>
        </button>
        <div data-faq-panel="${idx}" class="${idx === 0 ? '' : 'hidden'}" style="padding:0 1.25rem 1.1rem;font-size:0.86rem;color:#70432D;line-height:1.8;border-top:1px solid rgba(235,211,184,0.6);">
          <p style="margin:0.75rem 0 0;">${esc(t(item.answer))}</p>
        </div>
      </div>`
      )
      .join('');

    listEl.querySelectorAll('[data-faq-toggle]').forEach((b) =>
      b.addEventListener('click', () => {
        const panel = listEl.querySelector(`[data-faq-panel="${b.dataset.faqToggle}"]`);
        panel?.classList.toggle('hidden');
      })
    );

    document.querySelectorAll('[data-faq-cat]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.faqCat === state.faqCategory);
    });
  }

  /* ----------------------------------------------------------------------
     Language & Static i18n Synchronization
     ---------------------------------------------------------------------- */
  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n-fa]').forEach((el) => {
      el.textContent = state.lang === 'fa' ? el.dataset.i18nFa : el.dataset.i18nEn;
    });
    document.querySelectorAll('[data-ph-fa]').forEach((el) => {
      el.placeholder = state.lang === 'fa' ? el.dataset.phFa : el.dataset.phEn;
    });
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'fa';
    saveStorage('velora_lang', state.lang);
    applyStaticI18n();
    renderChrome();
    renderCurrentPage();
  }

  function renderCurrentPage() {
    const page = document.body.dataset.page;
    if (page === 'home') renderHomePage();
    else if (page === 'products') renderProductsPage();
    else if (page === 'product') renderProductDetailsPage();
    else if (page === 'gifts') renderGiftsPage();
    else if (page === 'journal') renderJournalPage();
    else if (page === 'faq') renderFaqPage();
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    nodes.forEach((n) => io.observe(n));
  }

  /* ----------------------------------------------------------------------
     Boot
     ---------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    applyStaticI18n();
    renderChrome();
    renderCurrentPage();

    const page = document.body.dataset.page;
    if (page === 'products') bindShopStaticControls();
    if (page === 'gifts') bindGiftsStaticControls();
    if (page === 'contact') renderContactStaticControls();
    if (page === 'faq') {
      document.querySelectorAll('[data-faq-cat]').forEach((b) =>
        b.addEventListener('click', () => {
          state.faqCategory = b.dataset.faqCat;
          renderFaqPage();
        })
      );
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
    initScrollReveal();
  });
})();
