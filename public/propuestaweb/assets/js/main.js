/* CELMOVIL · Propuesta web — interacciones del sitio (sin librerías externas) */
(function () {
  'use strict';

  const CART_KEY = 'celmovil_propuesta_cart';
  const BASE = document.body.dataset.base || '';
  const money = (n) => 'S/ ' + Number(n).toLocaleString('es-PE', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2
  });
  const finalPrice = (p) => Math.max(0, p.price - (p.discount || 0));
  const bySlug = (slug) => CEL.products.find((p) => p.slug === slug);
  const byId = (id) => CEL.products.find((p) => p.id === Number(id));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (text) => 'https://wa.me/' + CEL.business.whatsapp + '?text=' + encodeURIComponent(text);

  /* ---------- Carrito (localStorage) ---------- */
  function getCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((i) => byId(i.id) && i.qty > 0) : [];
    } catch (e) { return []; }
  }
  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    updateCartUI();
  }
  function cartCount() { return getCart().reduce((sum, i) => sum + i.qty, 0); }
  function updateCartUI() {
    const n = cartCount();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }
  function addToCart(id, qty) {
    const p = byId(id);
    if (!p) return;
    qty = Math.max(1, parseInt(qty || 1, 10) || 1);
    const cart = getCart();
    const found = cart.find((i) => i.id === p.id);
    if (found) found.qty = Math.min(99, found.qty + qty); else cart.push({ id: p.id, qty });
    saveCart(cart);
    toast('Agregado al carrito: ' + p.name, 'Ver carrito');
    if (window.renderCartPage) window.renderCartPage();
  }

  /* ---------- Aviso flotante (toast) ---------- */
  let toastTimer;
  function toast(message, linkText) {
    let el = document.getElementById('site-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'site-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = '<span>' + esc(message) + '</span>' + (linkText ? ' <a href="' + BASE + 'carrito.html">' + esc(linkText) + '</a>' : '');
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  /* ---------- Menú móvil ---------- */
  function initMobileMenu() {
    const panel = document.getElementById('mobile-nav');
    const openBtn = document.querySelector('[data-menu-open]');
    const closeBtn = document.querySelector('[data-menu-close]');
    if (!panel || !openBtn) return;
    const close = () => { panel.classList.remove('open'); document.body.classList.remove('no-scroll'); openBtn.setAttribute('aria-expanded', 'false'); };
    openBtn.addEventListener('click', () => { panel.classList.add('open'); document.body.classList.add('no-scroll'); openBtn.setAttribute('aria-expanded', 'true'); if (closeBtn) closeBtn.focus(); });
    if (closeBtn) closeBtn.addEventListener('click', close);
    panel.addEventListener('click', (e) => { if (e.target === panel) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });
  }

  /* ---------- Tarjetas de producto ---------- */
  function productCard(p) {
    const final = finalPrice(p);
    const hasDiscount = p.discount > 0;
    const pct = hasDiscount ? Math.round((p.discount / p.price) * 100) : 0;
    const catLabel = (CEL.categories.find((c) => c.id === p.cat) || {}).label || '';
    const href = BASE + 'producto/' + p.slug + '.html';
    return '' +
      '<article class="product-card">' +
        '<a class="product-media" href="' + href + '" aria-label="' + esc(p.name) + '">' +
          (hasDiscount ? '<span class="product-badge">-' + pct + '%</span>' : '') +
          '<img src="' + BASE + p.image + '" alt="' + esc(p.name) + '" loading="lazy" width="720" height="720">' +
        '</a>' +
        '<div class="product-body">' +
          '<span class="product-cat">' + esc(catLabel) + '</span>' +
          '<h3 class="product-title"><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
          '<div class="product-price">' +
            '<span class="price-now">' + money(final) + '</span>' +
            (hasDiscount ? '<span class="price-old">' + money(p.price) + '</span>' : '') +
          '</div>' +
          '<div class="product-actions">' +
            '<button class="btn btn-dark btn-sm" type="button" data-add="' + p.id + '">Agregar</button>' +
            '<a class="icon-btn" href="' + href + '" aria-label="Ver ficha de ' + esc(p.name) + '">' +
              '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Catálogo con filtros ---------- */
  function initCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    const chipsWrap = document.getElementById('catalog-chips');
    const search = document.getElementById('catalog-search');
    const sort = document.getElementById('catalog-sort');
    const meta = document.getElementById('catalog-meta');
    const params = new URLSearchParams(location.search);
    let state = {
      cat: params.get('cat') && CEL.categories.some((c) => c.id === params.get('cat')) ? params.get('cat') : 'todos',
      q: params.get('q') || '',
      sort: params.get('orden') || 'relevancia'
    };
    if (search) search.value = state.q;

    function renderChips() {
      chipsWrap.innerHTML = CEL.categories.map((c) => {
        const count = c.id === 'todos' ? CEL.products.length : CEL.products.filter((p) => p.cat === c.id).length;
        return '<button class="chip' + (state.cat === c.id ? ' active' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
          esc(c.label) + ' <small>' + count + '</small></button>';
      }).join('');
    }
    function filtered() {
      const q = state.q.trim().toLowerCase();
      let list = CEL.products.filter((p) => (state.cat === 'todos' || p.cat === state.cat) &&
        (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
      if (state.sort === 'precio-asc') list.sort((a, b) => finalPrice(a) - finalPrice(b));
      else if (state.sort === 'precio-desc') list.sort((a, b) => finalPrice(b) - finalPrice(a));
      else if (state.sort === 'nombre') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
      return list;
    }
    function render() {
      const list = filtered();
      grid.innerHTML = list.length ? list.map(productCard).join('') :
        '<div class="empty-state" style="grid-column:1/-1"><h2>No encontramos modelos con ese filtro</h2><p>Prueba con otra categoría o término de búsqueda.</p><button class="btn btn-dark" type="button" id="catalog-reset">Ver todo el catálogo</button></div>';
      if (meta) meta.textContent = list.length + (list.length === 1 ? ' producto encontrado' : ' productos encontrados');
      renderChips();
      revealScan(grid);
      const reset = document.getElementById('catalog-reset');
      if (reset) reset.addEventListener('click', () => { state = { cat: 'todos', q: '', sort: 'relevancia' }; if (search) search.value = ''; if (sort) sort.value = 'relevancia'; syncUrl(); render(); });
      syncUrl();
    }
    function syncUrl() {
      const p = new URLSearchParams();
      if (state.cat !== 'todos') p.set('cat', state.cat);
      if (state.q) p.set('q', state.q);
      if (state.sort !== 'relevancia') p.set('orden', state.sort);
      const qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }
    chipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.cat = btn.dataset.cat;
      render();
    });
    if (search) search.addEventListener('input', () => { state.q = search.value; render(); });
    if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });
    render();
  }

  /* ---------- Página de carrito ---------- */
  function renderCartPage() {
    const wrap = document.getElementById('cart-content');
    if (!wrap) return;
    const cart = getCart();
    if (!cart.length) {
      wrap.innerHTML = '<div class="cart-empty" style="grid-column:1/-1">' +
        '<div class="benefit-icon" style="margin:0 auto 14px;width:56px;height:56px;border-radius:16px">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h15l-1.6 8.5a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5.4 4.2A1 1 0 0 0 4.4 3H3"/><circle cx="9.5" cy="20" r="1.2"/><circle cx="17.5" cy="20" r="1.2"/></svg>' +
        '</div>' +
        '<h2>Tu carrito está vacío</h2>' +
        '<p>Explora el catálogo y agrega tu próximo vehículo eléctrico.</p>' +
        '<a class="btn btn-primary" href="catalogo.html">Ver catálogo</a>' +
        '</div>';
      revealScan(wrap);
      return;
    }
    const rows = cart.map((item) => {
      const p = byId(item.id);
      const final = finalPrice(p);
      return '<article class="cart-item">' +
        '<a class="cart-item-media" href="producto/' + p.slug + '.html"><img src="' + p.image + '" alt="' + esc(p.name) + '" width="200" height="200"></a>' +
        '<div class="cart-item-info">' +
          '<h3><a href="producto/' + p.slug + '.html">' + esc(p.name) + '</a></h3>' +
          '<div class="unit">' + money(final) + ' por unidad' + (p.discount > 0 ? ' · antes ' + money(p.price) : '') + '</div>' +
          '<div class="cart-item-controls">' +
            '<div class="qty">' +
              '<button type="button" data-cart-dec="' + p.id + '" aria-label="Quitar una unidad">−</button>' +
              '<input type="number" inputmode="numeric" min="1" max="99" value="' + item.qty + '" data-cart-qty="' + p.id + '" aria-label="Cantidad de ' + esc(p.name) + '">' +
              '<button type="button" data-cart-inc="' + p.id + '" aria-label="Agregar una unidad">+</button>' +
            '</div>' +
            '<button type="button" class="link-remove" data-cart-remove="' + p.id + '">Quitar</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item-total">' + money(final * item.qty) + '</div>' +
      '</article>';
    }).join('');
    const subtotal = cart.reduce((sum, i) => sum + finalPrice(byId(i.id)) * i.qty, 0);
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const waMsg = 'Hola CELMOVIL, quiero realizar este pedido:\n' + cart.map((i) => {
      const p = byId(i.id);
      return '• ' + p.name + ' x' + i.qty + ' — ' + money(finalPrice(p) * i.qty);
    }).join('\n') + '\nTotal: ' + money(subtotal) + '\n¿Me confirman stock y forma de pago?';
    wrap.innerHTML = '<div class="cart-items">' + rows + '</div>' +
      '<aside class="cart-sidebar" aria-label="Resumen del pedido">' +
        '<h2>Resumen del pedido</h2>' +
        '<div class="summary-row"><span>Productos (' + count + ')</span><strong>' + money(subtotal) + '</strong></div>' +
        '<div class="summary-row"><span>Entrega</span><span>Coordinar en Trujillo o envío nacional</span></div>' +
        '<div class="summary-row total"><span>Total</span><span>' + money(subtotal) + '</span></div>' +
        '<a class="btn btn-wa btn-lg" href="' + waLink(waMsg) + '" target="_blank" rel="noopener">' +
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.2 8.2 0 0 1-12 7.2L4 20l1.1-4.4a8.2 8.2 0 1 1 15.4-3.9z"/><path d="M8.7 9.1c.2 2.9 2.6 5.3 5.5 5.5.6 0 1-.4 1-1l-.1-1-2-.7-.9.9a6.5 6.5 0 0 1-2.6-2.7l.9-.9-.7-2-1-.1c-.6 0-1 .4-1 1z" fill="currentColor" stroke="none"/></svg>' +
          'Finalizar compra por WhatsApp</a>' +
        '<p class="cart-note">Al enviar el pedido se abre WhatsApp con el detalle listo. Un asesor confirma stock, entrega y medio de pago. En la web final también se podrá pagar en línea.</p>' +
        '<p class="cart-note">Los precios y el stock se confirman antes de cerrar la compra. Si un modelo está agotado, te ayudamos a encontrar una alternativa.</p>' +
        '<a class="btn btn-outline" href="catalogo.html">Seguir comprando</a>' +
      '</aside>';
    revealScan(wrap);
    wrap.querySelectorAll('[data-cart-inc]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.cartInc, 1)));
    wrap.querySelectorAll('[data-cart-dec]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.cartDec, -1)));
    wrap.querySelectorAll('[data-cart-remove]').forEach((b) => b.addEventListener('click', () => {
      saveCart(getCart().filter((i) => i.id !== Number(b.dataset.cartRemove)));
      renderCartPage();
    }));
    wrap.querySelectorAll('[data-cart-qty]').forEach((input) => input.addEventListener('change', () => {
      const q = Math.max(1, Math.min(99, parseInt(input.value, 10) || 1));
      const cart2 = getCart();
      const f = cart2.find((i) => i.id === Number(input.dataset.cartQty));
      if (f) f.qty = q;
      saveCart(cart2);
      renderCartPage();
    }));
  }
  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find((i) => i.id === Number(id));
    if (!item) return;
    item.qty = Math.max(1, Math.min(99, item.qty + delta));
    saveCart(cart);
    renderCartPage();
  }
  window.renderCartPage = renderCartPage;

  /* ---------- Cantidad y compra directa en ficha de producto ---------- */
  function initProductDetail() {
    const addBtn = document.getElementById('detail-add');
    if (!addBtn) return;
    const qtyInput = document.getElementById('detail-qty');
    const slug = document.body.dataset.slug;
    const product = bySlug(slug);
    if (!product) return;

    document.querySelectorAll('[data-qty-step]').forEach((b) => b.addEventListener('click', () => {
      const cur = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = Math.max(1, Math.min(99, cur + Number(b.dataset.qtyStep)));
    }));
    addBtn.addEventListener('click', () => addToCart(product.id, qtyInput.value));
    const waBtn = document.getElementById('detail-wa');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value, 10) || 1;
        const final = finalPrice(product);
        const msg = 'Hola CELMOVIL, me interesa la ' + product.name + ' (' + money(final) + ')' +
          (qty > 1 ? ' x' + qty + ' unidades' : '') + '. ¿Me pueden dar más información?';
        window.open(waLink(msg), '_blank', 'noopener');
      });
    }
  }

  /* ---------- Añadir al carrito desde cualquier tarjeta ---------- */
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      addToCart(add.dataset.add, 1);
    }
  });

  /* ---------- Formularios que abren WhatsApp con el mensaje listo ---------- */
  function initForms() {
    document.querySelectorAll('form[data-wa-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        let msg = (form.dataset.waIntro || 'Hola CELMOVIL, ') + '\n';
        data.forEach((value, key) => {
          if (String(value).trim()) msg += '• ' + key + ': ' + String(value).trim() + '\n';
        });
        window.open(waLink(msg.trim()), '_blank', 'noopener');
        toast('Abrimos WhatsApp con tu mensaje listo para enviar.');
      });
    });
  }

  /* ---------- Acordeón FAQ: una respuesta abierta a la vez ---------- */
  function initFaq() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) items.forEach((other) => { if (other !== d) other.open = false; });
    }));
  }

  /* ---------- Año del pie de página ---------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Modo oscuro (preferencia guardada en el navegador) ---------- */
  const THEME_KEY = 'celmovil_propuesta_theme';
  function initTheme() {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    const buttons = document.querySelectorAll('[data-theme-toggle]');
    const apply = (dark) => {
      if (dark) root.dataset.theme = 'dark'; else root.removeAttribute('data-theme');
      const label = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', dark ? 'Modo claro' : 'Modo oscuro');
      });
      if (meta) meta.setAttribute('content', dark ? '#0A0C11' : '#0C0E13');
    };
    const saved = (() => { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } })();
    apply(saved === 'dark');
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark';
      try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) {}
      apply(dark);
    }));
  }

  /* ---------- Slider del hero (portada) ---------- */
  function initHeroSlider() {
    const slider = document.querySelector('[data-hero-slider]');
    if (!slider) return;
    const track = slider.querySelector('[data-hero-track]');
    const slides = Array.from(slider.querySelectorAll('[data-hero-slide]'));
    const dots = Array.from(slider.querySelectorAll('[data-slide-to]'));
    const prevBtn = slider.querySelector('[data-slide-prev]');
    const nextBtn = slider.querySelector('[data-slide-next]');
    const pauseBtn = slider.querySelector('[data-slide-pause]');
    const counter = slider.querySelector('[data-slide-current]');
    if (!track || slides.length < 2) return;

    const DURATION = 4000;
    let current = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));
    let remaining = DURATION, startedAt = 0, timerId = null;
    let userPaused = false;

    /* El avance automático siempre está activo, aunque el sistema tenga
       las animaciones reducidas. Solo se detiene con el botón de pausa
       o cuando la pestaña está oculta. */
    const isPaused = () => userPaused || document.hidden;

    function updateUI() {
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        if (active) { slide.removeAttribute('inert'); slide.removeAttribute('aria-hidden'); }
        else { slide.setAttribute('inert', ''); slide.setAttribute('aria-hidden', 'true'); }
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
      });
      if (counter) counter.textContent = String(current + 1).padStart(2, '0');
      slider.style.setProperty('--slide', current);
    }
    function stopTimer() {
      if (timerId !== null) {
        clearTimeout(timerId); timerId = null;
        remaining = Math.max(0, remaining - (performance.now() - startedAt));
      }
    }
    function startTimer() {
      if (timerId !== null || isPaused()) return;
      if (remaining <= 0) remaining = DURATION;
      startedAt = performance.now();
      timerId = setTimeout(() => { timerId = null; go(current + 1); }, remaining);
    }
    function syncPause() {
      slider.classList.toggle('is-paused', isPaused());
      if (isPaused()) stopTimer(); else startTimer();
    }
    function restartProgress() {
      const dot = dots[current];
      const fill = dot && dot.querySelector('.hero-dot-fill');
      if (!fill) return;
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    }
    function go(target) {
      const total = slides.length;
      const next = ((target % total) + total) % total;
      if (next === current) { remaining = DURATION; syncPause(); return; }
      stopTimer();
      slider.style.setProperty('--enter-x', next > current ? '1' : '-1');
      current = next;
      remaining = DURATION;
      updateUI();
      restartProgress();
      syncPause();
    }

    updateUI();
    restartProgress();
    startTimer();

    if (prevBtn) prevBtn.addEventListener('click', () => go(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => go(current + 1));
    dots.forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.slideTo))));
    if (pauseBtn) pauseBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      const label = userPaused ? 'Reanudar carrusel' : 'Pausar carrusel';
      pauseBtn.setAttribute('aria-label', label);
      pauseBtn.setAttribute('title', label);
      syncPause();
    });

    /* El slider sigue avanzando aunque el mouse o el foco estén encima.
       Solo se pausa con el botón de pausa o cuando la pestaña está oculta. */
    document.addEventListener('visibilitychange', syncPause);

    /* Teclado */
    slider.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const tag = e.target.tagName;
      const isField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable;
      if (isField) return;
      e.preventDefault();
      go(e.key === 'ArrowLeft' ? current - 1 : current + 1);
    });

    /* Deslizar con el dedo o el mouse sobre la diapositiva */
    let downX = 0, downY = 0, tracking = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('a, button')) return;
      tracking = true; downX = e.clientX; downY = e.clientY;
    });
    track.addEventListener('pointerup', (e) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - downX, dy = e.clientY - downY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? current + 1 : current - 1);
    });
    track.addEventListener('pointercancel', () => { tracking = false; });
  }

  /* ---------- Cabecera con sombra al hacer scroll ---------- */
  function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Animación de bloques al hacer scroll ---------- */
  /* Grupos de elementos: selector, animación y espera entre elementos
     del mismo grupo (step) con un tope (max) para no retrasar demasiado. */
  const REVEAL_GROUPS = [
      { sel: '.page-hero .container > *', anim: 'up', step: 110, max: 330 },
      { sel: '.breadcrumb', anim: 'fade' },
      { sel: '.section-head', anim: 'up' },
      { sel: '.cat-card', anim: 'zoom-up', step: 100, max: 300 },
      { sel: '.accessories-band', anim: 'zoom' },
      { sel: '.product-card', anim: 'up', step: 80, max: 400 },
      { sel: '.exp-copy', anim: 'left' },
      { sel: '.exp-card', anim: 'up', step: 100, max: 300 },
      { sel: '.stat', anim: 'zoom-up', step: 100, max: 300 },
      { sel: '.showroom-img', anim: 'zoom' },
      { sel: '.showroom-grid > div:not(.showroom-img)', anim: 'right' },
      { sel: '.testimonial', anim: 'up', step: 90, max: 270 },
      { sel: '.cta-band', anim: 'zoom-up' },
      { sel: '.split-media', anim: 'left' },
      { sel: '.split > div:not(.split-media)', anim: 'right' },
      { sel: '.value-card', anim: 'up', step: 110, max: 330 },
      { sel: '.faq-item', anim: 'up', step: 80, max: 400 },
      { sel: '.prose > *', anim: 'up', step: 70, max: 280 },
      { sel: '.contact-card', anim: 'up', step: 90, max: 270 },
      { sel: '.contact-form', anim: 'right' },
      { sel: '.map-frame', anim: 'zoom-up' },
      { sel: '.catalog-toolbar', anim: 'up' },
      { sel: '.catalog-meta', anim: 'fade' },
      { sel: '.detail-media', anim: 'left' },
      { sel: '.detail-info > *', anim: 'up', step: 65, max: 360 },
      { sel: '.cart-item', anim: 'up', step: 80, max: 320 },
      { sel: '.cart-sidebar', anim: 'right' },
      { sel: '.cart-empty, .empty-state', anim: 'zoom-up' },
      { sel: 'main .mt-32', anim: 'up' },
      { sel: '.footer-grid > *', anim: 'up', step: 100, max: 300 },
      { sel: '.footer-bottom', anim: 'fade' }
    ];

  let revealIO = null;

  function finishReveal(el, delay) {
    setTimeout(() => {
      el.classList.remove('reveal', 'in');
      el.removeAttribute('data-reveal');
      el.style.removeProperty('--reveal-delay');
    }, delay + 1000);
  }

  /* Prepara los bloques nuevos dentro de un contenedor (o de la página)
     y los anima cuando entran en pantalla. Los que ya están preparados
     o animados se dejan como están. */
  function revealScan(root) {
    if (!('IntersectionObserver' in window)) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          revealIO.unobserve(el);
          el.classList.add('in');
          const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
          finishReveal(el, delay);
        });
      }, { threshold: .06, rootMargin: '0px 0px -30px 0px' });
    }
    const scope = root || document;
    REVEAL_GROUPS.forEach((group) => {
      const found = [];
      if (scope !== document && scope.matches && scope.matches(group.sel)) found.push(scope);
      scope.querySelectorAll(group.sel).forEach((el) => found.push(el));
      found.forEach((el) => {
        if (el.classList.contains('reveal') || el.classList.contains('in')) return;
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.matches && c.matches(group.sel))
          : [el];
        const idx = Math.max(0, siblings.indexOf(el));
        const delay = group.step ? Math.min(idx * group.step, group.max || 400) : 0;
        el.dataset.reveal = group.anim || 'up';
        if (delay > 0) el.style.setProperty('--reveal-delay', delay + 'ms');
        el.classList.add('reveal');
        revealIO.observe(el);
      });
    });
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    revealScan(document);

    /* Red de seguridad: mostrar todo antes de imprimir. */
    const showAll = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
      el.classList.add('in');
      finishReveal(el, 0);
    });
    window.addEventListener('beforeprint', showAll);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeader();
    initHeroSlider();
    initMobileMenu();
    initCatalog();
    initProductDetail();
    initForms();
    initFaq();
    initYear();
    updateCartUI();
    renderCartPage();
    initReveal();
  });
})();
