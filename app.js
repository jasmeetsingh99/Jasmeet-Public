const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'electronics',
    price: 79.99,
    emoji: '🎧',
    description: 'Premium sound quality with up to 30 hours battery life.',
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    category: 'electronics',
    price: 59.99,
    emoji: '⌨️',
    description: 'Tactile switches, RGB backlight, compact TKL layout.',
  },
  {
    id: 3,
    name: 'Smart Watch',
    category: 'electronics',
    price: 129.99,
    emoji: '⌚',
    description: 'Track fitness, notifications, and sleep from your wrist.',
  },
  {
    id: 4,
    name: 'Portable Bluetooth Speaker',
    category: 'electronics',
    price: 44.99,
    emoji: '🔊',
    description: 'Waterproof, 12-hour playtime, rich 360° sound.',
  },
  {
    id: 5,
    name: 'Classic Hoodie',
    category: 'clothing',
    price: 34.99,
    emoji: '👕',
    description: 'Soft cotton blend, relaxed fit, available in 8 colours.',
  },
  {
    id: 6,
    name: 'Slim-Fit Chinos',
    category: 'clothing',
    price: 49.99,
    emoji: '👖',
    description: 'Versatile everyday trousers with stretch comfort fabric.',
  },
  {
    id: 7,
    name: 'Running Sneakers',
    category: 'clothing',
    price: 89.99,
    emoji: '👟',
    description: 'Lightweight mesh upper, responsive cushioned sole.',
  },
  {
    id: 8,
    name: 'Leather Wallet',
    category: 'clothing',
    price: 24.99,
    emoji: '👛',
    description: 'Slim bifold genuine leather, 6 card slots.',
  },
  {
    id: 9,
    name: 'Clean Code',
    category: 'books',
    price: 19.99,
    emoji: '📘',
    description: 'Robert C. Martin\'s guide to writing maintainable software.',
  },
  {
    id: 10,
    name: 'Atomic Habits',
    category: 'books',
    price: 16.99,
    emoji: '📗',
    description: 'James Clear on building good habits and breaking bad ones.',
  },
  {
    id: 11,
    name: 'The Pragmatic Programmer',
    category: 'books',
    price: 22.99,
    emoji: '📙',
    description: 'Timeless advice for crafting robust, adaptable software.',
  },
  {
    id: 12,
    name: 'Wireless Phone Charger',
    category: 'electronics',
    price: 29.99,
    emoji: '🔋',
    description: '15W fast wireless charging pad, universal compatibility.',
  },
];

let cart = [];
let activeFilter = 'all';

// DOM refs
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');

// Render products
function renderProducts(filter) {
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image">${product.emoji}</div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.category;
    renderProducts(activeFilter);
  });
});

// Add to cart (event delegation)
productsGrid.addEventListener('click', e => {
  const btn = e.target.closest('.add-to-cart');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  const product = products.find(p => p.id === id);
  addToCart(product);
});

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showToast(`${product.emoji} ${product.name} added to cart`);
}

function updateCart() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  cartCount.textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button class="remove-item" data-id="${item.id}" title="Remove">✕</button>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'block';
    cartTotal.textContent = `$${total.toFixed(2)}`;
  }
}

// Cart item controls
cartItems.addEventListener('click', e => {
  const id = parseInt(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains('remove-item')) {
    cart = cart.filter(item => item.id !== id);
  } else if (e.target.dataset.action === 'inc') {
    cart.find(item => item.id === id).qty += 1;
  } else if (e.target.dataset.action === 'dec') {
    const item = cart.find(item => item.id === id);
    if (item.qty > 1) item.qty -= 1;
    else cart = cart.filter(i => i.id !== id);
  }

  updateCart();
});

// Checkout button
cartFooter.addEventListener('click', e => {
  if (e.target.classList.contains('btn-checkout')) {
    cart = [];
    updateCart();
    closeCartSidebar();
    showToast('Order placed! Thank you for shopping with us.');
  }
});

// Open / close cart
function openCartSidebar() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCartSidebar);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// Toast
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// Init
renderProducts('all');
