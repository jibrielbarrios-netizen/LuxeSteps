let storeProducts = [];
let cart = JSON.parse(localStorage.getItem('luxesteps_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  injectCartModal();
  loadStoreData();
  setupForms();
});

async function loadStoreData() {
  try {
    if (CONFIG.APPS_SCRIPT_URL.includes('YOUR_SCRIPT_ID')) {
      throw new Error('Using local fallback catalog');
    }
    const res = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=all`);
    const json = await res.json();
    if (json.status === 'success') {
      storeProducts = json.data.products;
      renderProducts(storeProducts);
      renderReviews(json.data.reviews);
      return;
    }
  } catch (err) {
    console.warn('Database fallback active:', err.message);
    storeProducts = CONFIG.FALLBACK_PRODUCTS;
    renderProducts(storeProducts);
    renderReviews([
      { customer: 'Marco R.', rating: 5, product: 'Aether Runner Pro', comment: 'Best cushioning I have ever felt. Fast GCash checkout!' },
      { customer: 'Clarissa D.', rating: 5, product: 'Velvet Court Classic', comment: 'True to size and super sleek leather finish.' }
    ]);
  }
}

function renderProducts(products, filter = 'All') {
  const featuredContainer = document.getElementById('featured-grid');
  const catalogContainer = document.getElementById('product-grid');
  const target = catalogContainer || featuredContainer;
  if (!target) return;

  let list = filter === 'All' ? products : products.filter(p => p.category === filter);
  if (featuredContainer && !catalogContainer) list = list.slice(0, 3);

  target.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="card-body">
        <span class="card-cat">${p.category} • ${p.stock} in stock</span>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-price">₱${Number(p.price).toLocaleString()}</div>
        <select id="size-${p.id}" class="size-select" aria-label="Select US Shoe Size">
          ${p.sizes.map(s => `<option value="US ${s}">Size: US ${s}</option>`).join('')}
        </select>
        <button class="btn btn-primary" onclick="addToCart('${p.id}')" ${p.stock <= 0 ? 'disabled' : ''}>
          ${p.stock > 0 ? 'Add to Bag' : 'Out of Stock'}
        </button>
      </div>
    </article>
  `).join('');
}

function filterCategory(category, btnElement) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
  renderProducts(storeProducts, category);
}

function addToCart(productId) {
  const product = storeProducts.find(p => p.id === productId);
  if (!product) return;
  const size = document.getElementById(`size-${productId}`).value;
  
  const existing = cart.find(item => item.id === productId && item.size === size);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, size, qty: 1 });

  saveCart();
  openCartModal();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('luxesteps_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => el.textContent = count);
}

function injectCartModal() {
  const modalHTML = `
    <div id="cart-modal" class="modal-backdrop">
      <div class="modal">
        <div class="modal-header">
          <h3>Your Bag & GCash Checkout</h3>
          <button class="close-btn" onclick="closeCartModal()">&times;</button>
        </div>
        <div id="cart-items-list"></div>
        <div id="checkout-section">
          <div class="gcash-box">
            <strong>Scan to Pay via GCash QR</strong>
            <img src="${CONFIG.GCASH_QR_IMAGE}" alt="GCash Payment QR Code">
            <p style="font-size:0.85rem;">Account: <strong>${CONFIG.GCASH_ACCOUNT_NAME}</strong> (${CONFIG.GCASH_NUMBER})</p>
            <p style="font-size:0.95rem; margin-top:4px;">Total Due: <strong id="gcash-total">₱0</strong></p>
          </div>
          <form id="order-form">
            <div class="form-group"><label>Full Name</label><input type="text" id="cust-name" required></div>
            <div class="form-group"><label>Email Address</label><input type="email" id="cust-email" required></div>
            <div class="form-group"><label>Mobile Number</label><input type="tel" id="cust-phone" required></div>
            <div class="form-group"><label>Complete Delivery Address</label><textarea id="cust-address" rows="2" required></textarea></div>
            <div class="form-group">
              <label>GCash 13-Digit Reference Number</label>
              <input type="text" id="gcash-ref" placeholder="e.g. 9012345678901" minlength="8" required>
            </div>
            <button type="submit" class="btn btn-gcash" id="submit-order-btn">Confirm GCash Order</button>
          </form>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openCartModal() {
  renderCartItems();
  document.getElementById('cart-modal').classList.add('open');
}

function closeCartModal() {
  document.getElementById('cart-modal').classList.remove('open');
}

function renderCartItems() {
  const listEl = document.getElementById('cart-items-list');
  const checkoutEl = document.getElementById('checkout-section');
  if (cart.length === 0) {
    listEl.innerHTML = '<p style="padding:1rem 0; color:#6b7280;">Your shopping bag is empty.</p>';
    checkoutEl.style.display = 'none';
    return;
  }
  checkoutEl.style.display = 'block';
  let total = 0;
  listEl.innerHTML = cart.map((item, idx) => {
    total += item.price * item.qty;
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem 0; border-bottom:1px solid #e5e7eb;">
        <div>
          <strong>${item.name}</strong> (${item.size})<br>
          <small>₱${item.price.toLocaleString()} x ${item.qty}</small>
        </div>
        <button onclick="removeFromCart(${idx})" style="color:#dc2626; background:none; border:none; cursor:pointer;">Remove</button>
      </div>
    `;
  }).join('');
  document.getElementById('gcash-total').textContent = `₱${total.toLocaleString()}`;
}

function renderReviews(reviews) {
  const container = document.getElementById('reviews-grid');
  if (!container || !reviews) return;
  container.innerHTML = reviews.map(r => `
    <div class="card" style="padding:1.25rem;">
      <div style="color:#f59e0b; font-size:1.1rem; margin-bottom:0.4rem;">${'★'.repeat(r.rating)}</div>
      <p style="font-style:italic; margin-bottom:0.75rem;">"${r.comment}"</p>
      <strong>${r.customer}</strong>
      <small style="color:#6b7280;">Verified Buyer • ${r.product}</small>
    </div>
  `).join('');
}

function setupForms() {
  // Checkout Order Submission
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submit-order-btn');
      btn.disabled = true;
      btn.textContent = 'Recording Order in Database...';

      const totalAmount = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const payload = {
        action: 'createOrder',
        customerName: document.getElementById('cust-name').value,
        email: document.getElementById('cust-email').value,
        phone: document.getElementById('cust-phone').value,
        address: document.getElementById('cust-address').value,
        gcashRefNumber: document.getElementById('gcash-ref').value,
        items: cart,
        totalAmount
      };

      try {
        await fetch(CONFIG.APPS_SCRIPT_URL, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        alert(`Order Confirmed! Thank you, ${payload.customerName}. Your GCash Ref #${payload.gcashRefNumber} is queued for verification.`);
        cart = [];
        saveCart();
        closeCartModal();
        loadStoreData();
      } catch (err) {
        alert('Order saved locally. Ensure Apps Script URL is connected for live Drive sync.');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Confirm GCash Order';
      }
    });
  }

  // Review Submission
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        action: 'addReview',
        customer: document.getElementById('rev-name').value,
        product: document.getElementById('rev-product').value,
        rating: document.getElementById('rev-rating').value,
        comment: document.getElementById('rev-comment').value
      };
      await fetch(CONFIG.APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify(payload) });
      alert('Thank you! Your review has been published.');
      reviewForm.reset();
      loadStoreData();
    });
  }

  // Contact Inquiry Submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        action: 'contactInquiry',
        name: document.getElementById('inq-name').value,
        email: document.getElementById('inq-email').value,
        subject: document.getElementById('inq-subject').value,
        message: document.getElementById('inq-message').value
      };
      await fetch(CONFIG.APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify(payload) });
      alert('Message sent! Our customer support team will reply within 24 hours.');
      contactForm.reset();
    });
  }
}
