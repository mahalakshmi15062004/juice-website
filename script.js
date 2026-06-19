// ═══════════════════════════
//   FRESHSIP — script.js
// ═══════════════════════════

// ── YEAR ──
document.getElementById('yr').textContent = new Date().getFullYear();

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ── NAVBAR SHADOW ON SCROLL ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 20 ? '0 4px 24px rgba(255,107,0,0.1)' : 'none';
});

// ── MENU FILTER TABS ──
const tabs  = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.menu-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ══ CART ══
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCart();

  // Bounce the FAB
  const fab = document.getElementById('cart-fab');
  fab.style.transform = 'scale(1.25)';
  setTimeout(() => fab.style.transform = '', 200);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const countEl  = document.getElementById('cart-count');
  const itemsEl  = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  const totalEl  = document.getElementById('cart-total');

  const totalQty  = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmt  = cart.reduce((s, i) => s + i.price * i.qty, 0);

  countEl.textContent = totalQty;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty. Add some juices! 🍹</p>';
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div style="font-size:0.78rem;color:#aaa">₹${item.price} × ${item.qty}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="cart-item-price">₹${item.price * item.qty}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
        </div>
      </div>
    `).join('');
    footerEl.style.display = 'block';
    totalEl.textContent = '₹' + totalAmt;
  }
}

function toggleCart() {
  document.getElementById('cart-panel').classList.toggle('open');
}

function placeOrder() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const items = cart.map(i => `${i.name} x${i.qty}`).join(', ');
  alert(`✅ Order placed!\n\nItems: ${items}\nTotal: ₹${total}\n\nThank you! We'll deliver soon 🚚`);
  cart = [];
  updateCart();
  toggleCart();
}

// ── SCROLL FADE-IN ──
const fadeEls = document.querySelectorAll(
  '.menu-card, .stat-item, .contact-card, .feat, .gallery-item, .about-blob, .section-title, .section-tag'
);
fadeEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ── CONTACT FORM ──
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  msg.textContent = '✅ Message sent! We will contact you soon 🍊';
  msg.style.color = '#2ECC71';
  this.reset();
  setTimeout(() => msg.textContent = '', 4000);
});

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAs.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#FF6B00';
    }
  });
}, { threshold: 0.5 }).observe
  ? sections.forEach(s => new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAs.forEach(a => a.style.color = '');
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.style.color = '#FF6B00';
        }
      });
    }, { threshold: 0.4 }).observe(s))
  : null;
