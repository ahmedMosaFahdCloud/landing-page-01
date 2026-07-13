/**
 * coffee-cart.js
 * Full shopping cart: state management, UI rendering, localStorage persistence
 */

'use strict';

const BenBrazilCart = (() => {

  const isArabic = document.documentElement.lang === 'ar';
  const STORAGE_KEY = 'ben-brazil-cart';

  // ─── State ─────────────────────────────────────────────────────────────────
  let items = [];

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) items = JSON.parse(saved);
    } catch(e) { items = []; }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  // ─── Cart Logic ─────────────────────────────────────────────────────────────
  function addItem(product) {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({ ...product, qty: 1 });
    }
    save();
    render();
    updateBadge();
    flyToCart(product.id);
    showCartPanel();
  }

  function removeItem(id) {
    items = items.filter(i => i.id !== id);
    save();
    render();
    updateBadge();
  }

  function changeQty(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    save();
    render();
    updateBadge();
  }

  function clear() {
    items = [];
    save();
    render();
    updateBadge();
  }

  function getTotal() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function getCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  // ─── Badge ─────────────────────────────────────────────────────────────────
  function updateBadge() {
    const badge = document.querySelector('#cart-badge');
    if (!badge) return;
    const count = getCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  // ─── Fly-to-Cart Animation ─────────────────────────────────────────────────
  function flyToCart(productId) {
    const card = document.querySelector(`[data-product-id="${productId}"]`);
    const cartBtn = document.querySelector('#cart-toggle-btn');
    if (!card || !cartBtn || !window.gsap) return;

    const cardRect = card.getBoundingClientRect();
    const cartRect = cartBtn.getBoundingClientRect();

    const clone = document.createElement('div');
    clone.className = 'fly-clone';
    clone.style.cssText = `
      position: fixed;
      z-index: 9999;
      width: 40px; height: 40px;
      border-radius: 50%;
      background: var(--accent);
      pointer-events: none;
      top: ${cardRect.top + cardRect.height / 2}px;
      left: ${cardRect.left + cardRect.width / 2}px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem;
    `;
    clone.innerHTML = '☕';
    document.body.appendChild(clone);

    gsap.to(clone, {
      duration: 0.8,
      top:      cartRect.top + cartRect.height / 2,
      left:     cartRect.left + cartRect.width / 2,
      scale:    0.2,
      opacity:  0,
      ease:     'power2.in',
      onComplete: () => {
        clone.remove();
        // Bounce the cart button
        gsap.to(cartBtn, { scale: 1.3, duration: 0.15, yoyo: true, repeat: 1 });
      },
    });
  }

  // ─── Panel Open / Close ────────────────────────────────────────────────────
  function showCartPanel() {
    const panel    = document.querySelector('#cart-panel');
    const overlay  = document.querySelector('#cart-overlay');
    if (!panel) return;
    panel.classList.add('open');
    overlay?.classList.add('open');
    document.body.classList.add('cart-open');
  }

  function hideCartPanel() {
    const panel    = document.querySelector('#cart-panel');
    const overlay  = document.querySelector('#cart-overlay');
    panel?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.classList.remove('cart-open');
  }

  // ─── Render ────────────────────────────────────────────────────────────────
  function render() {
    const listEl   = document.querySelector('#cart-items-list');
    const totalEl  = document.querySelector('#cart-total');
    const emptyEl  = document.querySelector('#cart-empty');
    const actionsEl = document.querySelector('#cart-actions');
    if (!listEl) return;

    if (items.length === 0) {
      listEl.innerHTML = '';
      emptyEl?.classList.remove('hidden');
      actionsEl?.classList.add('hidden');
      if (totalEl) totalEl.textContent = isArabic ? '٠ ريال' : '0 SAR';
      return;
    }

    emptyEl?.classList.add('hidden');
    actionsEl?.classList.remove('hidden');

    listEl.innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="cart-item-body">
          <h4 class="cart-item-name">${item.name}</h4>
          <span class="cart-item-weight">${item.weight}</span>
          <div class="cart-item-footer">
            <div class="cart-qty-control">
              <button class="qty-btn" onclick="BenBrazilCart.changeQty('${item.id}', -1)" aria-label="decrease">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" onclick="BenBrazilCart.changeQty('${item.id}', 1)" aria-label="increase">+</button>
            </div>
            <span class="cart-item-price">${(item.price * item.qty).toLocaleString(isArabic ? 'ar-SA' : 'en-US')} ${isArabic ? 'ريال' : 'SAR'}</span>
          </div>
        </div>
        <button class="cart-item-remove" onclick="BenBrazilCart.removeItem('${item.id}')" aria-label="remove">
          <i class="bi bi-x"></i>
        </button>
      </div>
    `).join('');

    const total = getTotal();
    if (totalEl) {
      totalEl.textContent = `${total.toLocaleString(isArabic ? 'ar-SA' : 'en-US')} ${isArabic ? 'ريال' : 'SAR'}`;
    }
  }

  // ─── Checkout ──────────────────────────────────────────────────────────────
  function checkout() {
    if (items.length === 0) return;
    const msg = isArabic
      ? `✅ شكراً لطلبك!\nالإجمالي: ${getTotal().toLocaleString('ar-SA')} ريال\nسيتم التواصل معك قريباً.`
      : `✅ Thank you for your order!\nTotal: ${getTotal().toLocaleString('en-US')} SAR\nWe'll be in touch shortly.`;
    alert(msg);
    clear();
    hideCartPanel();
  }

  // ─── Init ──────────────────────────────────────────────────────────────────
  function init() {
    load();
    render();
    updateBadge();

    // Cart toggle button
    document.querySelector('#cart-toggle-btn')?.addEventListener('click', () => {
      const panel = document.querySelector('#cart-panel');
      if (panel?.classList.contains('open')) {
        hideCartPanel();
      } else {
        showCartPanel();
      }
    });

    // Close button
    document.querySelector('#cart-close-btn')?.addEventListener('click', hideCartPanel);

    // Overlay click closes
    document.querySelector('#cart-overlay')?.addEventListener('click', hideCartPanel);

    // Checkout button
    document.querySelector('#cart-checkout-btn')?.addEventListener('click', checkout);

    // Clear button
    document.querySelector('#cart-clear-btn')?.addEventListener('click', () => {
      if (isArabic ? confirm('هل تريد إفراغ السلة؟') : confirm('Clear all cart items?')) {
        clear();
      }
    });
  }

  // ─── Public API ─────────────────────────────────────────────────────────────
  return { init, addItem, removeItem, changeQty, clear, checkout, showCartPanel, hideCartPanel };

})();
