/**
 * coffee-cart.js
 * Shopping Cart Module supporting dynamic translations (AR/EN) in a single HTML file.
 */

'use strict';

const BenBrazilCart = (() => {

  const STORAGE_KEY = 'ben-brazil-cart';
  let items = [];

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) items = JSON.parse(saved);
    } catch(e) {
      items = [];
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function getLang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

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

  function updateBadge() {
    const badge = document.querySelector('#cart-badge');
    if (!badge) return;
    const count = getCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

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
      background: var(--gold);
      pointer-events: none;
      top: ${cardRect.top + cardRect.height / 2}px;
      left: ${cardRect.left + cardRect.width / 2}px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem;
    `;
    clone.innerHTML = '<i class="bi bi-cup-hot-fill" style="color: #0a0705; font-size: 1.1rem;"></i>';
    document.body.appendChild(clone);

    gsap.to(clone, {
      duration: 0.8,
      top: cartRect.top + cartRect.height / 2,
      left: cartRect.left + cartRect.width / 2,
      scale: 0.2,
      opacity: 0,
      ease: 'power2.in',
      onComplete: () => {
        clone.remove();
        gsap.to(cartBtn, { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1 });
      },
    });
  }

  function showCartPanel() {
    const panel = document.querySelector('#cart-panel');
    const overlay = document.querySelector('#cart-overlay');
    if (!panel) return;
    panel.classList.add('open');
    overlay?.classList.add('open');
    document.body.classList.add('cart-open');
  }

  function hideCartPanel() {
    const panel = document.querySelector('#cart-panel');
    const overlay = document.querySelector('#cart-overlay');
    panel?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.classList.remove('cart-open');
  }

  function render() {
    const listEl = document.querySelector('#cart-items-list');
    const totalEl = document.querySelector('#cart-total');
    const emptyEl = document.querySelector('#cart-empty');
    const actionsEl = document.querySelector('#cart-actions');
    if (!listEl) return;

    const currentLang = getLang();
    const isAr = currentLang === 'ar';

    if (items.length === 0) {
      listEl.innerHTML = '';
      emptyEl?.classList.remove('hidden');
      actionsEl?.classList.add('hidden');
      if (totalEl) totalEl.textContent = isAr ? '٠ ريال' : '0 SAR';
      return;
    }

    emptyEl?.classList.add('hidden');
    actionsEl?.classList.remove('hidden');

    listEl.innerHTML = items.map(item => {
      // Find matching item details from current language products if translation is needed
      const priceText = isAr ? `${(item.price * item.qty).toLocaleString('ar-SA')} ريال` : `${item.price * item.qty} SAR`;
      const displayName = isAr ? item.name : (item.nameEn || item.name);
      const displayWeight = isAr ? item.weight : (item.weightEn || item.weight);

      return `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img">
            <img src="${item.img}" alt="${displayName}" loading="lazy" />
          </div>
          <div class="cart-item-body">
            <h4 class="cart-item-name">${displayName}</h4>
            <span class="cart-item-weight">${displayWeight}</span>
            <div class="cart-item-footer">
              <div class="cart-qty-control">
                <button class="qty-btn" onclick="BenBrazilCart.changeQty('${item.id}', -1)" aria-label="decrease">−</button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-btn" onclick="BenBrazilCart.changeQty('${item.id}', 1)" aria-label="increase">+</button>
              </div>
              <span class="cart-item-price">${priceText}</span>
            </div>
          </div>
          <button class="cart-item-remove" onclick="BenBrazilCart.removeItem('${item.id}')" aria-label="remove">
            <i class="bi bi-x"></i>
          </button>
        </div>
      `;
    }).join('');

    const total = getTotal();
    if (totalEl) {
      totalEl.textContent = isAr ? `${total.toLocaleString('ar-SA')} ريال` : `${total} SAR`;
    }
  }

  function checkout() {
    if (items.length === 0) return;
    const isAr = getLang() === 'ar';
    const total = getTotal();
    const alertMsg = isAr
      ? `✅ تم استلام طلبك بنجاح!\nالمجموع الإجمالي: ${total.toLocaleString('ar-SA')} ريال.\nسيتم شحنها مباشرة من الرياض.`
      : `✅ Your order has been placed successfully!\nTotal Amount: ${total} SAR.\nYour specialty coffee will ship immediately from Riyadh.`;
    alert(alertMsg);
    clear();
    hideCartPanel();
  }

  function init() {
    load();
    render();
    updateBadge();

    document.querySelector('#cart-toggle-btn')?.addEventListener('click', () => {
      const panel = document.querySelector('#cart-panel');
      if (panel?.classList.contains('open')) {
        hideCartPanel();
      } else {
        showCartPanel();
      }
    });

    document.querySelector('#cart-close-btn')?.addEventListener('click', hideCartPanel);
    document.querySelector('#cart-overlay')?.addEventListener('click', hideCartPanel);
    document.querySelector('#cart-checkout-btn')?.addEventListener('click', checkout);
    document.querySelector('#cart-clear-btn')?.addEventListener('click', () => {
      const isAr = getLang() === 'ar';
      const confirmMsg = isAr ? 'هل أنت متأكد من تفريغ عربة التسوق؟' : 'Are you sure you want to clear your cart?';
      if (confirm(confirmMsg)) {
        clear();
      }
    });
  }

  return { init, addItem, removeItem, changeQty, clear, checkout, showCartPanel, hideCartPanel, render, updateBadge };

})();
