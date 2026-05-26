/* ═══════════════════════════════════════════════════════════
   SYNERGY SPORTS HUB — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

// ─── Navigation ───
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks = document.querySelector('.nav__links');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  });

  // Mobile menu toggle
  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => navLinks?.classList.remove('open'));
  });

  // Initialize tabs
  initTabs();
  // Initialize calendar
  initCalendar();
  // Initialize modals
  initModals();
  // Initialize quantity controls
  initQty();
  // Animate on scroll
  initScrollAnimations();
});

// ─── Tabs ───
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.tab');
    const parentSection = tabGroup.closest('.section') || tabGroup.parentElement;
    const contents = parentSection.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        const target = document.getElementById(tab.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  });
}

// ─── Booking Calendar ───
function initCalendar() {
  document.querySelectorAll('.calendar-table td.available').forEach(cell => {
    cell.addEventListener('click', function() {
      // Deselect others
      document.querySelectorAll('.calendar-table td.selected').forEach(c => {
        c.classList.remove('selected');
        c.classList.add('available');
      });
      this.classList.remove('available');
      this.classList.add('selected');
      // Show booking modal
      showModal('bookingModal');
    });
  });
}

// ─── Modals ───
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      showModal(trigger.dataset.modal);
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hideModal(overlay.id);
    });
  });
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', () => {
      const overlay = btn.closest('.modal-overlay');
      if (overlay) hideModal(overlay.id);
    });
  });
}

function showModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('show');
}
function hideModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('show');
}

// ─── Quantity Controls ───
function initQty() {
  document.querySelectorAll('.qty').forEach(ctrl => {
    const minus = ctrl.querySelector('.qty-minus');
    const plus = ctrl.querySelector('.qty-plus');
    const input = ctrl.querySelector('input');
    minus?.addEventListener('click', () => {
      let v = parseInt(input.value) || 1;
      if (v > 1) input.value = v - 1;
      updateCartTotals();
    });
    plus?.addEventListener('click', () => {
      let v = parseInt(input.value) || 1;
      input.value = v + 1;
      updateCartTotals();
    });
  });
}

// ─── Toast Notifications ───
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── Add to Cart ───
function addToCart(name) {
  const badge = document.querySelector('.nav__cart-badge');
  if (badge) {
    let count = parseInt(badge.textContent) || 0;
    badge.textContent = count + 1;
  }
  showToast(`${name} added to cart!`);
}

// ─── Cart Totals ───
function updateCartTotals() {
  let subtotal = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const price = parseFloat(item.dataset.price) || 0;
    const qty = parseInt(item.querySelector('.qty input')?.value) || 1;
    const lineTotal = price * qty;
    const lineTotalEl = item.querySelector('.cart-item__total');
    if (lineTotalEl) lineTotalEl.textContent = `$${lineTotal.toFixed(2)}`;
    subtotal += lineTotal;
  });
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// ─── Scroll Animations ───
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .stat, .section-header').forEach(el => {
    observer.observe(el);
  });
}

// ─── Admin Sidebar Active ───
function setAdminActive() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.admin-sidebar__link').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
}
if (document.querySelector('.admin-sidebar')) setAdminActive();
