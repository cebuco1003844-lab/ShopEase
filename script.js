/* =========================================================
   ShopEase — script.js
   All front-end logic: products, search, filter, sort,
   modal, cart, checkout, validation, orders, toasts.
   ========================================================= */

/* ---------------------------------------------------------
   1. PRODUCT DATA
   --------------------------------------------------------- */
const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 499,
    stock: 20,
    rating: 4.8,
    description:
      "A smooth, responsive wireless mouse with a 2.4GHz connection and long battery life.",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 1499,
    stock: 12,
    rating: 4.7,
    description:
      "Tactile mechanical keyboard with backlit keys, built for typing comfort and speed.",
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80",
  },
  {
    id: 3,
    name: "Bluetooth Earbuds",
    category: "Electronics",
    price: 499,
    stock: 18,
    rating: 4.5,
    description:
      "Compact true-wireless earbuds with noise isolation and a pocket-sized charging case.",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
  },
  {
    id: 4,
    name: "Portable Power Bank",
    category: "Electronics",
    price: 599,
    stock: 25,
    rating: 4.6,
    description:
      "10,000mAh power bank that charges two devices at once, slim enough for any bag.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdyu5G10s_rsMTLrjwtAYurcH4a9ZxVY38S5NH1x7o1w&s=10",
  },
  {
    id: 5,
    name: "Desk Lamp",
    category: "Home",
    price: 1299,
    stock: 15,
    rating: 4.4,
    description:
      "Adjustable LED desk lamp with three brightness levels and a foldable arm.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
  },
  {
    id: 6,
    name: "Ceramic Mug Set",
    category: "Home",
    price: 399,
    stock: 30,
    rating: 4.3,
    description:
      "Set of two matte ceramic mugs, dishwasher and microwave safe.",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
  },
  {
    id: 7,
    name: "Cotton Throw Blanket",
    category: "Home",
    price: 699,
    stock: 14,
    rating: 4.6,
    description:
      "Soft, breathable cotton throw blanket, perfect for the couch or bed.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8SKExs202JLW2BrJVS1JWrh2fXEDce3Dj1J-GWiF2Bg&s=10",
  },
  {
    id: 8,
    name: "Scented Candle",
    category: "Home",
    price: 299,
    stock: 40,
    rating: 4.5,
    description:
      "Hand-poured soy candle with a warm vanilla-sandalwood scent, 40-hour burn time.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw3h3EXhUiWiBdLncXcAQwv8H3y65IrS662rARDe2smA&s=10",
  },
  {
    id: 9,
    name: "Cotton Graphic Tee",
    category: "Clothing",
    price: 339,
    stock: 35,
    rating: 4.4,
    description:
      "Soft 100% cotton t-shirt with a minimalist print, true to size.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  },
  {
    id: 10,
    name: "Denim Jacket",
    category: "Clothing",
    price: 1099,
    stock: 10,
    rating: 4.6,
    description:
      "Classic mid-wash denim jacket with button front and chest pockets.",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
  },
  {
    id: 11,
    name: "Everyday Hoodie",
    category: "Clothing",
    price: 1099,
    stock: 22,
    rating: 4.7,
    description:
      "Heavyweight fleece hoodie with a relaxed fit and kangaroo pocket.",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
  },
  {
    id: 12,
    name: "Running Socks (3-Pack)",
    category: "Clothing",
    price: 299,
    stock: 50,
    rating: 4.2,
    description:
      "Breathable, cushioned running socks, sold in a pack of three.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOqZNwRtSAXNpQU2DcDcWODHKl_75Lom2LkCcdg6MqySBDDMcAkMO3GTv-&s=10",
  },
  {
    id: 13,
    name: "Spiral Notebook Set",
    category: "School Supplies",
    price: 199,
    stock: 60,
    rating: 4.3,
    description:
      "Set of three 80-page spiral notebooks, wide-ruled and durable.",
    image:
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80",
  },
  {
    id: 14,
    name: "Gel Pen Set (10pcs)",
    category: "School Supplies",
    price: 149,
    stock: 70,
    rating: 4.5,
    description: "Smooth-writing gel pens in ten colors, quick-drying ink.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn5KyFrKBp1OSrSSoqYksS8dmGgfoJmL8lKUc50lSH6g&s",
  },
  {
    id: 15,
    name: "Scientific Calculator",
    category: "School Supplies",
    price: 499,
    stock: 20,
    rating: 4.7,
    description:
      "Reliable scientific calculator with 240+ functions for school and exams.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQweHoyS5XX4VOin6BgnhY0UZcBWuMAazhoeb_PvpwVMw&s=10",
  },
  {
    id: 16,
    name: "Canvas Tote Bag",
    category: "Accessories",
    price: 349,
    stock: 32,
    rating: 4.4,
    description:
      "Sturdy canvas tote with reinforced handles, roomy enough for books or groceries.",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
  },
  {
    id: 17,
    name: "Leather Wallet",
    category: "Accessories",
    price: 499,
    stock: 18,
    rating: 4.6,
    description:
      "Slim genuine leather wallet with six card slots and a coin pocket.",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
  },
  {
    id: 18,
    name: "Analog Wrist Watch",
    category: "Accessories",
    price: 799,
    stock: 9,
    rating: 4.5,
    description:
      "Minimalist analog watch with a stainless steel case and leather strap.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
  },
  {
    id: 19,
    name: "Hydrating Face Serum",
    category: "Beauty",
    price: 449,
    stock: 26,
    rating: 4.6,
    description:
      "Lightweight hyaluronic acid serum that hydrates and smooths skin texture.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
  },
  {
    id: 20,
    name: "Matte Lipstick",
    category: "Beauty",
    price: 399,
    stock: 45,
    rating: 4.4,
    description:
      "Long-wearing matte lipstick in a universally flattering rose shade.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3Zeo6KTc1Bj5polC3OpDVXpOUpj_YKXegbHB24VRsg&s",
  },
  {
    id: 21,
    name: "Yoga Mat",
    category: "Sports",
    price: 499,
    stock: 16,
    rating: 4.5,
    description:
      "Non-slip 6mm yoga mat with a carrying strap, great for home workouts.",
    image:
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&q=80",
  },
  {
    id: 22,
    name: "Adjustable Dumbbell Set",
    category: "Sports",
    price: 2499,
    stock: 8,
    rating: 4.7,
    description:
      "Pair of adjustable dumbbells, 2-10kg per hand, compact for home gyms.",
    image:
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&q=80",
  },
  {
    id: 23,
    name: "Insulated Water Bottle",
    category: "Sports",
    price: 549,
    stock: 0,
    rating: 4.6,
    description:
      "Double-walled stainless steel bottle that keeps drinks cold for 24 hours.",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
  },
];

const CATEGORIES = [
  "All",
  "Electronics",
  "Clothing",
  "School Supplies",
  "Accessories",
  "Home",
  "Beauty",
  "Sports",
];
const DELIVERY_FEE = 50;

/* ---------------------------------------------------------
   2. STATE
   --------------------------------------------------------- */
let cart = []; // [{id, qty}]
let activeCategory = "All";
let searchTerm = "";
let sortMode = "default";
let modalProductId = null;
let modalQty = 1;

/* ---------------------------------------------------------
   3. HELPERS
   --------------------------------------------------------- */
function formatCurrency(amount) {
  return (
    "₱" +
    amount.toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

function getProduct(id) {
  return products.find((p) => p.id === id);
}

function ratingStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------------------------------------------------------
   4. LOCAL STORAGE
   --------------------------------------------------------- */
function saveCart() {
  localStorage.setItem("shopease_cart", JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem("shopease_cart");
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch (e) {
      cart = [];
    }
  }
}

/* ---------------------------------------------------------
   5. CATEGORY PILLS
   --------------------------------------------------------- */
function renderCategoryPills() {
  const homeWrap = document.getElementById("categoryPills");
  const toolbarWrap = document.getElementById("toolbarPills");
  homeWrap.innerHTML = "";
  toolbarWrap.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const homeBtn = document.createElement("button");
    homeBtn.type = "button";
    homeBtn.className = "cat-pill" + (cat === activeCategory ? " active" : "");
    homeBtn.textContent = cat;
    homeBtn.addEventListener("click", () => {
      activeCategory = cat;
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
      renderCategoryPills();
      renderProducts();
    });
    homeWrap.appendChild(homeBtn);

    const toolBtn = homeBtn.cloneNode(true);
    toolBtn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategoryPills();
      renderProducts();
    });
    toolbarWrap.appendChild(toolBtn);
  });
}

/* ---------------------------------------------------------
   6. FILTER + SEARCH + SORT
   --------------------------------------------------------- */
function getVisibleProducts() {
  let list = products.slice();

  // category filter
  if (activeCategory !== "All") {
    list = list.filter((p) => p.category === activeCategory);
  }

  // search filter (name, category, description)
  if (searchTerm.trim() !== "") {
    const q = searchTerm.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }

  // sort
  switch (sortMode) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      list.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

/* ---------------------------------------------------------
   7. RENDER PRODUCTS
   --------------------------------------------------------- */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const resultCount = document.getElementById("resultCount");
  const list = getVisibleProducts();

  grid.innerHTML = "";

  if (list.length === 0) {
    noResults.hidden = false;
    resultCount.textContent = "";
    return;
  }
  noResults.hidden = true;
  resultCount.textContent = `Showing ${list.length} of ${products.length} products`;

  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const inStock = p.stock > 0;

    card.innerHTML = `
      <div class="product-thumb">
        <span class="stock-badge ${inStock ? "" : "out"}">${inStock ? "In Stock" : "Out of Stock"}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-rating">${ratingStars(p.rating)} <span>${p.rating.toFixed(1)}</span></p>
        <p class="product-price">${formatCurrency(p.price)}</p>
        <div class="product-actions">
          <button type="button" class="btn btn-primary add-cart-btn" data-id="${p.id}" ${inStock ? "" : "disabled"}>Add to Cart</button>
          <button type="button" class="btn btn-secondary view-details-btn" data-id="${p.id}">View Details</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id), 1));
  });
  grid.querySelectorAll(".view-details-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      openProductModal(Number(btn.dataset.id)),
    );
  });
}

/* ---------------------------------------------------------
   8. PRODUCT DETAILS MODAL
   --------------------------------------------------------- */
function openProductModal(id) {
  const p = getProduct(id);
  if (!p) return;
  modalProductId = id;
  modalQty = 1;

  document.getElementById("modalCategory").textContent = p.category;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.name;
  document.getElementById("modalProductName").textContent = p.name;
  document.getElementById("modalRating").innerHTML =
    `${ratingStars(p.rating)} <span>${p.rating.toFixed(1)}</span>`;
  document.getElementById("modalPrice").textContent = formatCurrency(p.price);
  document.getElementById("modalDescription").textContent = p.description;
  document.getElementById("modalStock").textContent =
    p.stock > 0 ? `${p.stock} available in stock` : "Currently out of stock";
  document.getElementById("modalQty").textContent = modalQty;

  const addBtn = document.getElementById("modalAddToCart");
  addBtn.disabled = p.stock === 0;
  addBtn.textContent = p.stock === 0 ? "Out of Stock" : "Add to Cart";

  document.getElementById("productModalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  document.getElementById("productModalOverlay").classList.remove("open");
  document.body.style.overflow = "";
  modalProductId = null;
}

function changeModalQty(delta) {
  const p = getProduct(modalProductId);
  if (!p) return;
  const next = modalQty + delta;
  if (next < 1) return;
  if (next > p.stock) {
    showToast("No more stock available.");
    return;
  }
  modalQty = next;
  document.getElementById("modalQty").textContent = modalQty;
}

/* ---------------------------------------------------------
   9. CART LOGIC
   --------------------------------------------------------- */
function addToCart(id, qty) {
  const p = getProduct(id);
  if (!p || p.stock === 0) return;

  const existing = cart.find((item) => item.id === id);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + qty > p.stock) {
    showToast("Not enough stock available.");
    return;
  }

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }

  saveCart();
  updateCartUI();
  showToast("✓ Product added to cart!");
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  showToast("✓ Product removed from cart.");
}

function changeCartQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  const p = getProduct(id);
  if (!item || !p) return;

  const next = item.qty + delta;
  if (next < 1) {
    removeFromCart(id);
    return;
  }
  if (next > p.stock) {
    showToast("No more stock available.");
    return;
  }

  item.qty = next;
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast("✓ Cart cleared.");
}

function calculateSubtotal() {
  return cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function calculateTotal() {
  const subtotal = calculateSubtotal();
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  return { subtotal, delivery, grandTotal: subtotal + delivery };
}

function totalCartItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ---------------------------------------------------------
   10. CART UI
   --------------------------------------------------------- */
function updateCartUI() {
  document.getElementById("cartCount").textContent = totalCartItems();

  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="empty-cart">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M3 3H5L5.4 5M5.4 5H21L18 13H7L5.4 5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/></svg>
        <p><strong>Your cart is empty.</strong><br>Start shopping and add some products!</p>
        <button type="button" class="btn btn-primary" id="emptyCartShopBtn">Shop Now</button>
      </div>
    `;
    footer.style.display = "none";
    const shopBtn = document.getElementById("emptyCartShopBtn");
    if (shopBtn) {
      shopBtn.addEventListener("click", () => {
        closeCart();
        document
          .getElementById("products")
          .scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  footer.style.display = "block";
  body.innerHTML = "";

  cart.forEach((item) => {
    const p = getProduct(item.id);
    if (!p) return;
    const subtotal = p.price * item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <span class="cart-item-name">${p.name}</span>
        <span class="cart-item-price">${formatCurrency(p.price)} × ${item.qty}</span>
        <div class="cart-item-bottom">
          <div class="cart-qty-control">
            <button type="button" class="cart-qty-minus" data-id="${p.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" class="cart-qty-plus" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </div>
          <span class="cart-item-subtotal">${formatCurrency(subtotal)}</span>
        </div>
        <button type="button" class="remove-link" data-id="${p.id}">Remove</button>
      </div>
    `;
    body.appendChild(row);
  });

  body
    .querySelectorAll(".cart-qty-minus")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        changeCartQty(Number(btn.dataset.id), -1),
      ),
    );
  body
    .querySelectorAll(".cart-qty-plus")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        changeCartQty(Number(btn.dataset.id), 1),
      ),
    );
  body
    .querySelectorAll(".remove-link")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        removeFromCart(Number(btn.dataset.id)),
      ),
    );

  const totals = calculateTotal();
  document.getElementById("cartSubtotal").textContent = formatCurrency(
    totals.subtotal,
  );
  document.getElementById("cartDelivery").textContent = formatCurrency(
    totals.delivery,
  );
  document.getElementById("cartGrandTotal").textContent = formatCurrency(
    totals.grandTotal,
  );

  document.getElementById("checkoutBtn").disabled = cart.length === 0;
}

function openCart() {
  document.getElementById("cartOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------
   11. CHECKOUT
   --------------------------------------------------------- */
function openCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  closeCart();
  renderOrderSummary();
  document.getElementById("checkoutOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function renderOrderSummary() {
  const wrap = document.getElementById("summaryItems");
  wrap.innerHTML = "";
  cart.forEach((item) => {
    const p = getProduct(item.id);
    if (!p) return;
    const row = document.createElement("div");
    row.className = "summary-item-row";
    row.innerHTML = `<span class="sname">${p.name} × ${item.qty}</span><span class="sval">${formatCurrency(p.price * item.qty)}</span>`;
    wrap.appendChild(row);
  });

  const totals = calculateTotal();
  document.getElementById("summarySubtotal").textContent = formatCurrency(
    totals.subtotal,
  );
  document.getElementById("summaryDelivery").textContent = formatCurrency(
    totals.delivery,
  );
  document.getElementById("summaryTotal").textContent = formatCurrency(
    totals.grandTotal,
  );
}

/* ---------------------------------------------------------
   12. FORM VALIDATION (checkout)
   --------------------------------------------------------- */
function setError(fieldId, message) {
  const errEl = document.getElementById("err-" + fieldId);
  if (errEl) errEl.textContent = message;
}

function clearErrors(ids) {
  ids.forEach((id) => setError(id, ""));
}

function validateCheckout() {
  const fields = [
    "fullName",
    "email",
    "phone",
    "address",
    "city",
    "postalCode",
  ];
  clearErrors([...fields, "payment"]);
  let valid = true;

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const postalCode = document.getElementById("postalCode").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked');

  if (!fullName) {
    setError("fullName", "Please enter your full name.");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError("email", "Please enter your email address.");
    valid = false;
  } else if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email address.");
    valid = false;
  }

  const phonePattern = /^[0-9+\-\s]{7,15}$/;
  if (!phone) {
    setError("phone", "Please enter your phone number.");
    valid = false;
  } else if (!phonePattern.test(phone)) {
    setError("phone", "Please enter a valid phone number.");
    valid = false;
  }

  if (!address) {
    setError("address", "Please enter your complete address.");
    valid = false;
  }
  if (!city) {
    setError("city", "Please enter your city.");
    valid = false;
  }
  if (!postalCode) {
    setError("postalCode", "Please enter your postal code.");
    valid = false;
  }
  if (!payment) {
    setError("payment", "Please select a payment method.");
    valid = false;
  }

  return valid
    ? {
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
        payment: payment.value,
      }
    : null;
}

/* ---------------------------------------------------------
   13. ORDER PLACEMENT
   --------------------------------------------------------- */
function generateOrderNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 900) + 100); // 3-digit-ish
  return `SE-${y}${m}${d}-${rand}`;
}

function placeOrder() {
  const data = validateCheckout();
  if (!data) {
    showToast("Please fix the highlighted fields.");
    return;
  }

  const totals = calculateTotal();
  const orderNumber = generateOrderNumber();

  // record simple order history in localStorage
  const order = {
    orderNumber,
    customer: data.fullName,
    email: data.email,
    total: totals.grandTotal,
    payment: data.payment,
    date: new Date().toISOString(),
    items: cart.map((item) => ({
      id: item.id,
      name: getProduct(item.id)?.name,
      qty: item.qty,
    })),
  };
  const history = JSON.parse(localStorage.getItem("shopease_orders") || "[]");
  history.push(order);
  localStorage.setItem("shopease_orders", JSON.stringify(history));

  showConfirmation(order);

  // reset cart + checkout form
  clearCart();
  document.getElementById("checkoutForm").reset();
  closeCheckout();
}

function showConfirmation(order) {
  document.getElementById("confirmOrderNumber").textContent = order.orderNumber;
  document.getElementById("confirmCustomer").textContent = order.customer;
  document.getElementById("confirmTotal").textContent = formatCurrency(
    order.total,
  );
  document.getElementById("confirmPayment").textContent = order.payment;

  document.getElementById("confirmationOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeConfirmation() {
  document.getElementById("confirmationOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------
   14. CONTACT FORM
   --------------------------------------------------------- */
function validateContactForm() {
  clearErrors(["cName", "cEmail", "cMessage"]);
  let valid = true;

  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    setError("cName", "Please enter your name.");
    valid = false;
  }
  if (!email) {
    setError("cEmail", "Please enter your email address.");
    valid = false;
  } else if (!emailPattern.test(email)) {
    setError("cEmail", "Please enter a valid email address.");
    valid = false;
  }
  if (!message) {
    setError("cMessage", "Please enter a message.");
    valid = false;
  }

  return valid;
}

/* ---------------------------------------------------------
   15. NAVIGATION (mobile menu, sticky header, smooth scroll)
   --------------------------------------------------------- */
function toggleMobileNav() {
  const nav = document.getElementById("mobileNav");
  const btn = document.getElementById("hamburgerBtn");
  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMobileNav() {
  document.getElementById("mobileNav").classList.remove("open");
  document
    .getElementById("hamburgerBtn")
    .setAttribute("aria-expanded", "false");
}

/* ---------------------------------------------------------
   16. EVENT WIRING
   --------------------------------------------------------- */
function initEvents() {
  // search
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    renderProducts();
  });
  document.getElementById("searchBtn").addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  // sort
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  // mobile nav
  document
    .getElementById("hamburgerBtn")
    .addEventListener("click", toggleMobileNav);
  document
    .querySelectorAll(".mobile-nav .nav-link")
    .forEach((a) => a.addEventListener("click", closeMobileNav));

  // product modal
  document
    .getElementById("closeProductModal")
    .addEventListener("click", closeProductModal);
  document
    .getElementById("productModalOverlay")
    .addEventListener("click", (e) => {
      if (e.target.id === "productModalOverlay") closeProductModal();
    });
  document
    .getElementById("modalQtyMinus")
    .addEventListener("click", () => changeModalQty(-1));
  document
    .getElementById("modalQtyPlus")
    .addEventListener("click", () => changeModalQty(1));
  document.getElementById("modalAddToCart").addEventListener("click", () => {
    if (modalProductId !== null) {
      addToCart(modalProductId, modalQty);
      closeProductModal();
    }
  });

  // cart drawer
  document.getElementById("cartToggle").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", (e) => {
    if (e.target.id === "cartOverlay") closeCart();
  });
  document.getElementById("clearCartBtn").addEventListener("click", () => {
    if (cart.length > 0) clearCart();
  });
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", openCheckout);

  // checkout modal
  document
    .getElementById("closeCheckout")
    .addEventListener("click", closeCheckout);
  document.getElementById("checkoutOverlay").addEventListener("click", (e) => {
    if (e.target.id === "checkoutOverlay") closeCheckout();
  });
  document
    .getElementById("placeOrderBtn")
    .addEventListener("click", placeOrder);

  // confirmation modal
  document
    .getElementById("continueShoppingBtn")
    .addEventListener("click", () => {
      closeConfirmation();
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
    });
  document.getElementById("backToHomeBtn").addEventListener("click", () => {
    closeConfirmation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // contact form
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const successEl = document.getElementById("contactSuccess");
    if (validateContactForm()) {
      successEl.hidden = false;
      document.getElementById("contactForm").reset();
      setTimeout(() => {
        successEl.hidden = true;
      }, 4000);
    } else {
      successEl.hidden = true;
    }
  });

  // footer category shortcuts
  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      activeCategory = link.dataset.footerCat;
      renderCategoryPills();
      renderProducts();
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
    });
  });

  // Escape key closes any open modal/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (
      document.getElementById("productModalOverlay").classList.contains("open")
    )
      closeProductModal();
    if (document.getElementById("cartOverlay").classList.contains("open"))
      closeCart();
    if (document.getElementById("checkoutOverlay").classList.contains("open"))
      closeCheckout();
    if (
      document.getElementById("confirmationOverlay").classList.contains("open")
    )
      closeConfirmation();
  });
}

/* ---------------------------------------------------------
   17. INIT
   --------------------------------------------------------- */
function init() {
  loadCart();
  renderCategoryPills();
  renderProducts();
  updateCartUI();
  initEvents();
}

document.addEventListener("DOMContentLoaded", init);
