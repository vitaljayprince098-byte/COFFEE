// ===== Product Data =====
const products = [
  {
    id: 1,
    name: "House Blend Latte",
    category: "coffee",
    desc: "Silky espresso with steamed milk and a touch of house syrup.",
    price: 4.75,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80",
    badge: "Popular"
  },
  {
    id: 2,
    name: "Single Origin Pour-Over",
    category: "coffee",
    desc: "Rotating single-origin beans, carefully poured for clarity.",
    price: 5.25,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80"
  },
  {
    id: 3,
    name: "Classic Cappuccino",
    category: "espresso",
    desc: "Equal parts espresso, steamed milk, and microfoam.",
    price: 4.50,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80",
    badge: "Classic"
  },
  {
    id: 4,
    name: "Double Espresso",
    category: "espresso",
    desc: "Rich, concentrated shot of our signature roast.",
    price: 3.50,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80"
  },
  {
    id: 5,
    name: "Iced Vanilla Latte",
    category: "iced",
    desc: "Chilled espresso, milk, and house vanilla over ice.",
    price: 5.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80",
    badge: "Refreshing"
  },
  {
    id: 6,
    name: "Cold Brew",
    category: "iced",
    desc: "Steeped 18 hours for smooth, low-acid flavor.",
    price: 4.75,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80"
  },
  {
    id: 7,
    name: "Caramel Frappe",
    category: "frappes",
    desc: "Blended espresso, ice, caramel, and whipped cream.",
    price: 5.75,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80"
  },
  {
    id: 8,
    name: "Mocha Frappe",
    category: "frappes",
    desc: "Chocolate, espresso, and ice blended to perfection.",
    price: 5.75,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f25da37?w=500&q=80"
  },
  {
    id: 9,
    name: "Earl Grey Latte",
    category: "tea",
    desc: "Bergamot tea steamed with milk and a hint of vanilla.",
    price: 4.25,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&q=80"
  },
  {
    id: 10,
    name: "Chamomile Honey",
    category: "tea",
    desc: "Calming herbal blend with local honey.",
    price: 3.75,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&q=80"
  },
  {
    id: 11,
    name: "Butter Croissant",
    category: "pastries",
    desc: "Flaky, golden layers of pure butter pastry.",
    price: 3.95,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80",
    badge: "Baked Daily"
  },
  {
    id: 12,
    name: "Almond Croissant",
    category: "pastries",
    desc: "Filled with almond cream and topped with sliced almonds.",
    price: 4.50,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=500&q=80",
    badge: "Best Seller"
  },
  {
    id: 13,
    name: "Blueberry Muffin",
    category: "pastries",
    desc: "Loaded with fresh blueberries and a crunchy top.",
    price: 3.75,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&q=80"
  },
  {
    id: 14,
    name: "Chocolate Chip Cookie",
    category: "pastries",
    desc: "Warm, gooey center with sea-salt finish.",
    price: 2.95,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80"
  },
  {
    id: 15,
    name: "Classic Cheesecake",
    category: "cakes",
    desc: "Creamy New York style with berry compote.",
    price: 6.50,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80"
  },
  {
    id: 16,
    name: "Tiramisu Slice",
    category: "cakes",
    desc: "Espresso-soaked ladyfingers and mascarpone.",
    price: 6.75,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80"
  },
  {
    id: 17,
    name: "Avocado Toast",
    category: "sandwiches",
    desc: "Sourdough, smashed avocado, chili flakes, poached egg.",
    price: 9.50,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=80"
  },
  {
    id: 18,
    name: "Turkey & Brie Panini",
    category: "sandwiches",
    desc: "Roasted turkey, brie, cranberry, pressed on ciabatta.",
    price: 11.25,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80"
  }
];

const bestSellerIds = [12, 1, 6, 11, 5, 15];

// ===== State =====
let cart = JSON.parse(localStorage.getItem('brewedCart')) || [];
let currentCategory = 'all';

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  // Hide loader
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);

  renderMenu();
  renderBestsellers();
  updateCartUI();
  setupEventListeners();
  setupScrollEffects();
});

// ===== Render Functions =====
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  
  grid.innerHTML = filtered.map(p => productCardHTML(p)).join('');
  attachProductEvents(grid);
}

function renderBestsellers() {
  const grid = document.getElementById('bestsellersGrid');
  const items = products.filter(p => bestSellerIds.includes(p.id));
  grid.innerHTML = items.map(p => productCardHTML(p, true)).join('');
  attachProductEvents(grid);
}

function productCardHTML(p, isBestseller = false) {
  const badge = p.badge ? `<span class="product-badge">${p.badge}</span>` : '';
  return `
    <div class="product-card ${isBestseller ? 'bestseller-card' : ''}" data-id="${p.id}">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${badge}
      </div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-meta">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <span class="product-rating">★ ${p.rating}</span>
        </div>
        <div class="product-actions">
          <div class="qty-selector">
            <button class="qty-minus" data-id="${p.id}">−</button>
            <span class="qty-value" data-id="${p.id}">1</span>
            <button class="qty-plus" data-id="${p.id}">+</button>
          </div>
          <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

function attachProductEvents(container) {
  container.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const span = container.querySelector(`.qty-value[data-id="${btn.dataset.id}"]`);
      span.textContent = Math.min(99, parseInt(span.textContent) + 1);
    });
  });
  container.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const span = container.querySelector(`.qty-value[data-id="${btn.dataset.id}"]`);
      span.textContent = Math.max(1, parseInt(span.textContent) - 1);
    });
  });
  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const qtySpan = container.querySelector(`.qty-value[data-id="${id}"]`);
      const qty = parseInt(qtySpan.textContent);
      addToCart(id, qty);
      qtySpan.textContent = '1';
    });
  });
}

// ===== Cart Logic =====
function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty, name: product.name, price: product.price, image: product.image });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('brewedCart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = totalCount;
  
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const checkoutTotal = document.getElementById('checkoutTotal');
  
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h5>${item.name}</h5>
          <div class="price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-qty">
            <button onclick="updateQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `).join('');
  }
  
  const total = getCartTotal().toFixed(2);
  totalEl.textContent = `$${total}`;
  if (checkoutTotal) checkoutTotal.textContent = `$${total}`;
}

// Make functions global for inline onclick
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;

// ===== Event Listeners =====
function setupEventListeners() {
  // Menu tabs
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderMenu(currentCategory);
    });
  });

  // Search
  document.getElementById('searchBtn').addEventListener('click', () => {
    document.getElementById('searchOverlay').classList.add('active');
    document.getElementById('searchInput').focus();
  });
  document.getElementById('closeSearch').addEventListener('click', () => {
    document.getElementById('searchOverlay').classList.remove('active');
  });
  document.getElementById('searchInput').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    if (q.length < 2) {
      renderMenu(currentCategory);
      return;
    }
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = filtered.length 
      ? filtered.map(p => productCardHTML(p)).join('')
      : '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No matches found.</p>';
    attachProductEvents(grid);
    // Scroll to menu
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  // Cart
  document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('active');
  });
  document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('active');
  });

  // Auth
  document.getElementById('userBtn').addEventListener('click', () => {
    document.getElementById('authModal').classList.add('active');
  });
  document.getElementById('closeAuth').addEventListener('click', () => {
    document.getElementById('authModal').classList.remove('active');
  });
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      document.getElementById(tab.dataset.tab + 'Form').classList.add('active');
    });
  });
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome back!');
    document.getElementById('authModal').classList.remove('active');
  });
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Account created! Welcome to Brewed.');
    document.getElementById('authModal').classList.remove('active');
  });

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('checkoutModal').classList.add('active');
    document.getElementById('checkoutTotal').textContent = `$${getCartTotal().toFixed(2)}`;
  });
  document.getElementById('closeCheckout').addEventListener('click', () => {
    document.getElementById('checkoutModal').classList.remove('active');
  });
  document.querySelectorAll('input[name="fulfillment"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      document.getElementById('addressGroup').style.display = 
        e.target.value === 'delivery' ? 'block' : 'none';
    });
  });
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Order placed! Thank you for choosing Brewed.');
    cart = [];
    saveCart();
    updateCartUI();
    document.getElementById('checkoutModal').classList.remove('active');
  });

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! We’ll be in touch soon.');
    e.target.reset();
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('You’re subscribed! Check your inbox.');
    e.target.reset();
  });

  // Mobile menu
  document.getElementById('mobileToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('active');
    });
  });

  // Close overlays on outside click
  document.getElementById('searchOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });
  document.getElementById('authModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });
  document.getElementById('checkoutModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
  });
}

function setupScrollEffects() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) current = section.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}
