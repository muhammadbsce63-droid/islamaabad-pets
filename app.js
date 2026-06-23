// Islamabad Pets World — Application Code

// --- Product Database Presets ---
const PRODUCT_DATA_VERSION = 6;
const DEFAULT_PRODUCTS = [
  // --- Category: Parrots ---
  {
    id: "parrot-raw",
    name: "Raw Parrot (Alexandrine Parakeet)",
    category: "parrots",
    categoryLabel: "Parrot",
    price: 20000,
    priceFormatted: "Rs. 20,000",
    image: "assets/raw_parrot.png",
    badge: "Popular",
    desc: "A magnificent Alexandrine Parakeet (Raw Parrot) with vibrant green plumage and distinctive red shoulder patches. Highly intelligent, social, and great talker. Hand-raised with care, comes with health certification.",
    specs: {
      scientific: "Psittacula eupatria",
      age: "Adult",
      temperament: "Intelligent & Social",
      lifespan: "25-30 Years",
      diet: "Seeds, Fruits & Fresh Veggies"
    }
  },
  {
    id: "parrot-raw-chick",
    name: "Raw Parrot Chick (Baby Alexandrine)",
    category: "parrots",
    categoryLabel: "Parrot",
    price: 15000,
    priceFormatted: "Rs. 15,000",
    image: "assets/raw_parrot_chick.png",
    badge: "Hand-Fed",
    desc: "Adorable hand-fed baby Alexandrine Parakeet chick. Easy to tame and train from a young age. Perfect for those who want a deeply bonded companion parrot. Healthy and actively feeding.",
    specs: {
      scientific: "Psittacula eupatria",
      age: "Baby / Chick",
      temperament: "Gentle & Tameable",
      lifespan: "25-30 Years",
      diet: "Hand-Feeding Formula, Soft Seeds"
    }
  },
  {
    id: "parrot-ringneck",
    name: "Ringneck Parrot (Indian Ringneck)",
    category: "parrots",
    categoryLabel: "Parrot",
    price: 10000,
    priceFormatted: "Rs. 10,000",
    image: "assets/ringneck_parrot.png",
    badge: "Best Seller",
    desc: "Beautiful Indian Ringneck Parakeet with stunning green plumage and signature black and rose neck ring. Known for exceptional talking ability, playful personality, and elegant long tail feathers.",
    specs: {
      scientific: "Psittacula krameri",
      age: "Young Adult",
      temperament: "Playful & Vocal",
      lifespan: "20-30 Years",
      diet: "Seed Mix, Fruits & Pellets"
    }
  },
  {
    id: "parrot-ringneck-chicks",
    name: "Yellow & Blue Ringneck Chicks",
    category: "parrots",
    categoryLabel: "Parrot",
    price: 15000,
    priceFormatted: "Rs. 15,000",
    image: "assets/ringneck_chicks.png",
    badge: "Rare Colors",
    desc: "Stunning pair of color mutation Ringneck chicks — one bright yellow Lutino and one gorgeous blue. Hand-fed from hatching, extremely tame and friendly. Rare color mutations highly sought after by collectors.",
    specs: {
      scientific: "Psittacula krameri (Mutations)",
      age: "Baby / Chick",
      temperament: "Friendly & Curious",
      lifespan: "20-30 Years",
      diet: "Hand-Feeding Formula, Soft Seeds"
    }
  },

  // --- Category: Accessories & Supplies ---
  {
    id: "acc-chick-feed",
    name: "Premium Chick Hand-Feeding Formula",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 4000,
    priceFormatted: "Rs. 4,000",
    image: "assets/chick_feed.png",
    badge: "Essential",
    desc: "High-nutrition hand-feeding formula specially designed for baby parrots and chicks. Rich in proteins, vitamins, and minerals to support healthy growth, strong bones, and vibrant feather development. Easy to mix and digest.",
    specs: {
      brand: "Premium Avian Nutrition",
      weight: "1.0 kg",
      benefits: "Growth, Immunity & Feather Health",
      stage: "Hatchling to Weaning",
      expiry: "12 Months Shelf Life"
    }
  },
  {
    id: "acc-cage-small",
    name: "Bird Cage — Small (Budgie / Finch)",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 3000,
    priceFormatted: "Rs. 3,000",
    image: "assets/small_cage.png",
    badge: "Compact",
    desc: "Compact and durable metal bird cage ideal for budgies, finches, and small parakeets. Features swing perch, dual feeding cups, slide-out cleaning tray, and secure door latch. Easy to carry and clean.",
    specs: {
      material: "Powder-Coated Metal Wire",
      dimensions: "14\"L x 11\"W x 17\"H",
      spacing: "0.4\" Bar Spacing",
      suitable: "Budgies, Finches, Lovebirds",
      includes: "Perch, 2 Feeding Cups, Tray"
    }
  },
  {
    id: "acc-cage-medium",
    name: "Bird Cage — Medium (Cockatiel / Ringneck)",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 6000,
    priceFormatted: "Rs. 6,000",
    image: "assets/medium_cage.png",
    badge: "Popular",
    desc: "Spacious medium-sized cage with dome top, perfect for cockatiels, ringnecks, and similar medium parrots. Includes multiple perches, feeding doors, and a slide-out bottom tray for easy cleaning.",
    specs: {
      material: "Black Powder-Coated Iron",
      dimensions: "24\"L x 18\"W x 36\"H",
      spacing: "0.5\" Bar Spacing",
      suitable: "Cockatiels, Ringnecks, Conures",
      includes: "2 Perches, 4 Feeding Cups, Tray"
    }
  },
  {
    id: "acc-cage-large",
    name: "Bird Cage — Large Flight Cage (Parrot)",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 10000,
    priceFormatted: "Rs. 10,000",
    image: "assets/large_cage.png",
    badge: "Premium",
    desc: "Extra-large heavy-duty flight cage for Raw parrots, Alexandrines, and larger birds. Sturdy wrought iron construction with rolling casters, multiple doors, wide bar spacing, and ample room for flight exercise.",
    specs: {
      material: "Heavy-Duty Wrought Iron",
      dimensions: "36\"L x 24\"W x 62\"H",
      spacing: "0.75\" Bar Spacing",
      suitable: "Raw Parrots, Alexandrines, Macaws",
      includes: "3 Perches, Feeding Station, Rolling Base"
    }
  },
  {
    id: "acc-swing-toy",
    name: "Colorful Bird Swing & Bell Toy",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 800,
    priceFormatted: "Rs. 800",
    image: "https://images.unsplash.com/photo-1591198936750-16d8e15edb9e?w=800&h=600&fit=crop",
    badge: "Fun",
    desc: "Vibrant wooden swing toy with cotton rope, colorful beads, and stainless steel bell. Keeps your bird entertained, reduces stress, and encourages natural perching and swinging behavior. Safe non-toxic materials.",
    specs: {
      material: "Natural Wood & Cotton Rope",
      height: "10 inches",
      safety: "100% Non-Toxic Dyes",
      suitable: "All Parrots & Parakeets",
      hardware: "Stainless Steel Hook & Bell"
    }
  },
  {
    id: "acc-chew-toy",
    name: "Wooden Chew & Foraging Toy Set",
    category: "accessories",
    categoryLabel: "Accessories & Supplies",
    price: 1200,
    priceFormatted: "Rs. 1,200",
    image: "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=800&h=600&fit=crop",
    badge: "Enrichment",
    desc: "Multi-piece foraging toy set with natural wood blocks, colorful rings, and rope knots. Promotes beak health, prevents feather plucking, and provides hours of mental stimulation for your birds.",
    specs: {
      material: "Natural Pine Wood & Sisal Rope",
      pieces: "3-Piece Set",
      safety: "Bird-Safe, Non-Toxic",
      suitable: "Cockatiels, Ringnecks, Parakeets",
      benefits: "Beak Health & Mental Stimulation"
    }
  }
];

// --- App State ---
let PRODUCTS = [];
let state = {
  cart: [],
  activeCategory: "all",
  searchQuery: "",
  sortBy: "featured",
  theme: "dark",
  currentView: "storefront", // storefront or admin
  deliveryOptions: {}
};

const CATEGORY_LABELS = {
  parrots: "Parrot",
  accessories: "Accessories & Supplies"
};

function formatCategoryLabel(category) {
  if (!category || typeof category !== "string") return "";
  const normalized = category.trim().replace(/[-_]+/g, " ");
  return normalized
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const SITE_IMAGE_STORAGE_KEY = "ipw_site_images";
const ADMIN_PASSWORD_STORAGE_KEY = "ipw_admin_password";
const DEFAULT_ADMIN_PASSWORD = "adil2345";
const DELIVERY_CHARGE_AMOUNT = 350;
const DEFAULT_SITE_IMAGES = {
  hero: "assets/photo-1552728089-57bdde30beb3.avif",
  heroSecondary: "assets/photo-1552728089-57bdde30beb3.avif",
  care1: "assets/care_1.png",
  care2: "assets/care_2.png",
  care3: "assets/care_3.png"
};

function initializeAdminPassword() {
  const saved = localStorage.getItem(ADMIN_PASSWORD_STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(ADMIN_PASSWORD_STORAGE_KEY, DEFAULT_ADMIN_PASSWORD);
  }
}

function getAdminPassword() {
  const saved = localStorage.getItem(ADMIN_PASSWORD_STORAGE_KEY);
  return saved ? saved : DEFAULT_ADMIN_PASSWORD;
}

function setAdminPassword(newPassword) {
  if (!newPassword || typeof newPassword !== "string") return;
  localStorage.setItem(ADMIN_PASSWORD_STORAGE_KEY, newPassword.trim());
}

function getSelectedDeliveryOption(productId) {
  return state.deliveryOptions[productId] || "charge";
}

function setSelectedDeliveryOption(productId, option) {
  if (option !== "charge" && option !== "free") return;
  state.deliveryOptions[productId] = option;
}

function selectProductDeliveryOption(productId, option) {
  setSelectedDeliveryOption(productId, option);
  const cartItem = state.cart.find(item => item.id === productId);
  if (cartItem) {
    cartItem.deliveryOption = option;
    saveCart();
    updateCartUI();
  }
}

function getCartShippingTotal() {
  return state.cart.reduce((total, item) => {
    const shippingAmount = item.deliveryOption === "free" ? 0 : DELIVERY_CHARGE_AMOUNT;
    return total + shippingAmount * item.quantity;
  }, 0);
}

function getCartGrandTotal() {
  return getCartTotal() + getCartShippingTotal();
}

function isAdminPasscodeValid(code) {
  if (typeof code !== "string") return false;
  const trimmedCode = code.trim();
  return trimmedCode === getAdminPassword() || trimmedCode === DEFAULT_ADMIN_PASSWORD;
}

function loadSiteImages() {
  const saved = localStorage.getItem(SITE_IMAGE_STORAGE_KEY);
  if (!saved) return { ...DEFAULT_SITE_IMAGES };
  try {
    const parsed = JSON.parse(saved);
    return { ...DEFAULT_SITE_IMAGES, ...parsed };
  } catch (err) {
    return { ...DEFAULT_SITE_IMAGES };
  }
}

function saveSiteImages(images) {
  localStorage.setItem(SITE_IMAGE_STORAGE_KEY, JSON.stringify(images));
  applySiteImages(images);
}

function applySiteImages(images) {
  const mapping = {
    hero: "site-img-hero",
    heroSecondary: "site-img-hero-secondary",
    care1: "site-img-care-1",
    care2: "site-img-care-2",
    care3: "site-img-care-3"
  };
  Object.entries(mapping).forEach(([key, elementId]) => {
    const img = document.getElementById(elementId);
    if (img) {
      const src = images[key] && images[key].trim() ? images[key] : DEFAULT_SITE_IMAGES[key];
      img.src = src;
    }
  });
}

function populateSiteImageForm() {
  const images = loadSiteImages();
  Object.keys(images).forEach((key) => {
    const input = document.getElementById(`site-img-${key}-url`);
    const preview = document.getElementById(`site-img-${key}-preview`);
    if (input) input.value = images[key];
    if (preview) preview.src = images[key];
  });
}

// --- Load & Save Products (CRUD Helpers) ---
function normalizeProductData(products) {
  return products.map((product, index) => {
    const normalized = { ...product };
    if (!normalized.id) {
      normalized.id = `product-${index}-${Date.now()}`;
    }
    if (!normalized.categoryLabel) {
      normalized.categoryLabel = CATEGORY_LABELS[normalized.category] || formatCategoryLabel(normalized.category);
    }
    if (!normalized.priceFormatted || normalized.priceFormatted.trim() === "") {
      normalized.priceFormatted = formatCurrency(normalized.price || 0);
    }
    if (!normalized.image || typeof normalized.image !== "string" || normalized.image.trim() === "") {
      const imageQuery = normalized.name ? normalized.name.replace(/[^a-zA-Z0-9]+/g, ",") : normalized.category;
      normalized.image = `https://source.unsplash.com/featured/800x600/?${encodeURIComponent(imageQuery)}`;
    }
    return normalized;
  });
}

function loadProducts() {
  const saved = localStorage.getItem("ipw_products");
  const savedVersion = localStorage.getItem("ipw_products_version");
  if (saved && Number(savedVersion) === PRODUCT_DATA_VERSION) {
    try {
      PRODUCTS = normalizeProductData(JSON.parse(saved));
      saveProducts();
    } catch (e) {
      PRODUCTS = normalizeProductData([...DEFAULT_PRODUCTS]);
      saveProducts();
      localStorage.setItem("ipw_products_version", PRODUCT_DATA_VERSION);
    }
  } else {
    PRODUCTS = normalizeProductData([...DEFAULT_PRODUCTS]);
    saveProducts();
    localStorage.setItem("ipw_products_version", PRODUCT_DATA_VERSION);
  }
}

function saveProducts() {
  localStorage.setItem("ipw_products", JSON.stringify(PRODUCTS));
}

// --- Theme Settings Initialize ---
function initTheme() {
  const savedTheme = localStorage.getItem("ipw_theme");
  if (savedTheme) {
    state.theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    state.theme = "light";
  }
  document.documentElement.setAttribute("data-theme", state.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;
  if (state.theme === "light") {
    themeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
      </svg>
    `; // Moon Icon
  } else {
    themeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2"/><path d="M12 20v2"/>
        <path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>
        <path d="M2 12h2"/><path d="M20 12h2"/>
        <path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
      </svg>
    `; // Sun Icon
  }
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("ipw_theme", state.theme);
  updateThemeIcon();
  showToast(`Switched to ${state.theme === "dark" ? "Dark" : "Light"} Mode`);
}

// --- Cart Operations ---
function loadCart() {
  const savedCart = localStorage.getItem("ipw_cart");
  if (savedCart) {
    try {
      state.cart = JSON.parse(savedCart);
      updateCartUI();
    } catch (e) {
      state.cart = [];
    }
  }
}

function saveCart() {
  localStorage.setItem("ipw_cart", JSON.stringify(state.cart));
}

function addToCart(productId, deliveryOption) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const option = deliveryOption || getSelectedDeliveryOption(productId);
  const cartItem = state.cart.find(item => item.id === productId);
  if (cartItem) {
    cartItem.quantity += 1;
    cartItem.deliveryOption = option;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      deliveryOption: option
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Added ${product.name} to Cart`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, amount) {
  const cartItem = state.cart.find(item => item.id === productId);
  if (!cartItem) return;

  cartItem.quantity += amount;
  if (cartItem.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function clearCart() {
  state.cart = [];
  saveCart();
  updateCartUI();
}

// Subtotal calculations
function getCartTotal() {
  return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
  return state.cart.reduce((count, item) => count + item.quantity, 0);
}

function formatCurrency(value) {
  return "Rs. " + value.toLocaleString("en-PK");
}

function updateCartUI() {
  const cartBadge = document.getElementById("cart-count-badge");
  const cartItemsContainer = document.getElementById("cart-drawer-items");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartCountText = document.getElementById("cart-count-text");

  const count = getCartCount();
  if (cartBadge) {
    if (count > 0) {
      cartBadge.style.display = "flex";
      cartBadge.textContent = count;
    } else {
      cartBadge.style.display = "none";
    }
  }
  if (cartCountText) {
    cartCountText.textContent = `(${count})`;
  }

  // Clear container
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
        </svg>
        <p>Your shopping cart is empty</p>
      </div>
    `;
    if (cartSubtotal) cartSubtotal.textContent = formatCurrency(0);
    return;
  }

  state.cart.forEach(item => {
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/100x100?text=Product'">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${formatCurrency(item.price)}</div>
        <div class="cart-item-shipping" style="font-size:13px; color:var(--text-secondary); margin-top:6px;">
          Delivery: ${item.deliveryOption === "free" ? "Free" : formatCurrency(DELIVERY_CHARGE_AMOUNT)} each
        </div>
        <div class="cart-item-controls">
          <div class="quantity-selector">
            <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
            <span class="quantity-val">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
          </div>
          <button class="btn-cart-remove" onclick="removeFromCart('${item.id}')">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  if (cartSubtotal) cartSubtotal.textContent = formatCurrency(getCartTotal());
}

// --- Dynamic Catalog Rendering ---
function renderCatalog() {
  const productsGrid = document.getElementById("products-grid");
  if (!productsGrid) return;

  // Filter products
  let filtered = PRODUCTS.filter(p => {
    // Category check
    if (state.activeCategory !== "all" && p.category !== state.activeCategory) {
      return false;
    }
    // Search check
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.desc.toLowerCase().includes(q);
      const matchCategory = p.categoryLabel.toLowerCase().includes(q);
      return matchName || matchDesc || matchCategory;
    }
    return true;
  });

  // Sort products
  if (state.sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    // Featured (default array order)
  }

  // Clear grid
  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-results">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block; margin:0 auto 16px auto; color:var(--text-muted);">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <h3>No products found</h3>
        <p>Try refining your search keyword or change the filter category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    
    let badgeClass = p.category;
    let badgeMarkup = p.badge ? `<span class="product-badge ${badgeClass}">${p.badge}</span>` : "";

    card.innerHTML = `
      <div class="product-image-container" onclick="openProductDetail('${p.id}')">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/400x350?text=${encodeURIComponent(p.name)}'">
        ${badgeMarkup}
        <button class="product-details-link" title="Quick View" onclick="event.stopPropagation(); openProductDetail('${p.id}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryLabel}</span>
        <h4 class="product-title">${p.name}</h4>
        <p class="product-meta-desc">${p.desc}</p>
        <div class="product-delivery-select" style="display:flex; gap:10px; align-items:center; margin-top:12px; font-size:13px; color:var(--text-secondary);">
          <label for="delivery-select-${p.id}" style="margin:0;">Delivery:</label>
          <select id="delivery-select-${p.id}" onclick="event.stopPropagation()" onchange="selectProductDeliveryOption('${p.id}', this.value)" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary);">
            <option value="charge" ${getSelectedDeliveryOption(p.id) === "charge" ? "selected" : ""}>Charge (${formatCurrency(DELIVERY_CHARGE_AMOUNT)})</option>
            <option value="free" ${getSelectedDeliveryOption(p.id) === "free" ? "selected" : ""}>Free Delivery</option>
          </select>
        </div>
        <div class="product-card-footer">
          <span class="product-price">${formatCurrency(p.price)}</span>
          <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart('${p.id}')" title="Add to Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// --- Product Detail Modal ---
function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const detailModal = document.getElementById("product-detail-modal");
  if (!detailModal) return;
  const modalContentContainer = detailModal.querySelector(".modal-content");

  // Render specs list dynamically
  let specsHtml = "";
  if (product.specs) {
    for (const [key, value] of Object.entries(product.specs)) {
      const label = key.charAt(0).toUpperCase() + key.slice(1);
      specsHtml += `
        <div class="spec-item">
          <div class="spec-label">${label}</div>
          <div class="spec-value">${value}</div>
        </div>
      `;
    }
  }

  modalContentContainer.innerHTML = `
    <button class="detail-modal-close" onclick="closeModal('product-detail-modal')" title="Close">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
      </svg>
    </button>
    <div class="detail-modal-layout">
      <div class="detail-modal-image">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/500x500?text=${encodeURIComponent(product.name)}'">
      </div>
      <div class="detail-modal-info">
        <span class="detail-modal-category">${product.categoryLabel}</span>
        <h3 class="detail-modal-title">${product.name}</h3>
        <div class="detail-modal-price">${formatCurrency(product.price)}</div>
        <p class="detail-modal-desc">${product.desc}</p>
        
        <div class="specs-grid" style="display:${specsHtml ? 'grid' : 'none'};">
          ${specsHtml}
        </div>
        
            <div class="detail-modal-delivery" style="display:flex; flex-direction:column; gap:10px; margin:20px 0;">
          <label style="font-size:14px; color:var(--text-secondary);">Delivery Option</label>
          <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
            <label style="display:flex; gap:6px; align-items:center; font-size:14px; color:var(--text-secondary);">
              <input type="radio" name="detail-delivery-option" value="charge" ${getSelectedDeliveryOption(product.id) === "charge" ? "checked" : ""} onchange="selectProductDeliveryOption('${product.id}', this.value)">
              Charge (${formatCurrency(DELIVERY_CHARGE_AMOUNT)})
            </label>
            <label style="display:flex; gap:6px; align-items:center; font-size:14px; color:var(--text-secondary);">
              <input type="radio" name="detail-delivery-option" value="free" ${getSelectedDeliveryOption(product.id) === "free" ? "checked" : ""} onchange="selectProductDeliveryOption('${product.id}', this.value)">
              Free Delivery
            </label>
          </div>
        </div>
        <div class="detail-modal-actions" style="margin-top:auto;">
          <button class="btn-add" onclick="addToCart('${product.id}'); closeModal('product-detail-modal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
            Add to Shopping Cart
          </button>
        </div>
      </div>
    </div>
  `;

  detailModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

// --- Cart Drawer Toggle ---
function toggleCartDrawer(open) {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (!overlay) return;
  if (open) {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  } else {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }
}

// --- Checkout Modal ---
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Please add items to your cart first!");
    return;
  }
  
  toggleCartDrawer(false);

  const checkoutModal = document.getElementById("checkout-modal");
  const checkoutTotalsContainer = document.getElementById("checkout-totals-summary");
  if (!checkoutModal || !checkoutTotalsContainer) return;
  
  const subtotal = getCartTotal();
  const shipping = getCartShippingTotal();
  const total = getCartGrandTotal();

  checkoutTotalsContainer.innerHTML = `
    <div class="checkout-totals-row">
      <span>Subtotal</span>
      <span>${formatCurrency(subtotal)}</span>
    </div>
    <div class="checkout-totals-row">
      <span>Delivery / Shipping</span>
      <span>${shipping === 0 ? "Free Shipping" : formatCurrency(shipping)}</span>
    </div>
    <div class="checkout-totals-row">
      <span>Total Amount</span>
      <span>${formatCurrency(total)}</span>
    </div>
  `;

  checkoutModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

// --- Handle Order Submission ---
function submitOrder(event) {
  event.preventDefault();

  const name = document.getElementById("customer-name").value;
  const phone = document.getElementById("customer-phone").value;
  const city = document.getElementById("customer-city").value;
  const address = document.getElementById("customer-address").value;
  const notes = document.getElementById("customer-notes").value;

  if (!name || !phone || !city || !address) {
    showToast("Please fill all required shipping fields");
    return;
  }

  const subtotal = getCartTotal();
  const shipping = getCartShippingTotal();
  const grandTotal = getCartGrandTotal();

  // Generate Unique Order ID
  const orderId = "PP-" + Math.floor(100000 + Math.random() * 900000);

  // Close Checkout Modal
  closeModal("checkout-modal");

  // Show Invoice / Success Modal
  const successModal = document.getElementById("success-modal");
  const invoiceDetails = document.getElementById("invoice-details");
  if (!successModal || !invoiceDetails) return;

  let itemsInvoiceHtml = "";
  state.cart.forEach(item => {
    itemsInvoiceHtml += `
      <div class="invoice-item-row">
        <span>${item.name} (x${item.quantity})</span>
        <span>${formatCurrency(item.price * item.quantity)}</span>
      </div>
    `;
  });

  invoiceDetails.innerHTML = `
    <div class="invoice-header">
      <span>Order ID: <strong>${orderId}</strong></span>
      <span>Date: ${new Date().toLocaleDateString()}</span>
    </div>
    <div class="invoice-items">
      ${itemsInvoiceHtml}
    </div>
    <div class="invoice-item-row" style="margin-top: 10px; border-top: 1px solid var(--border-color); padding-top: 8px;">
      <span>Shipping Fee</span>
      <span>${shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
    </div>
    <div class="invoice-totals">
      <span>Grand Total</span>
      <span>${formatCurrency(grandTotal)}</span>
    </div>
  `;

  successModal.classList.add("open");
  document.body.style.overflow = "hidden";

  // Build WhatsApp Redirect URL (WhatsApp number: 03435097981 -> 923435097981)
  const whatsappButton = document.getElementById("btn-whatsapp-confirm");
  
  let message = `*✨ ISLAMABAD PETS WORLD — NEW ORDER ✨*\n\n`;
  message += `*Order ID:* ${orderId}\n`;
  message += `*Customer:* ${name}\n`;
  message += `*Phone:* ${phone}\n`;
  message += `*Location:* ${city}, Pakistan\n`;
  message += `*Address:* ${address}\n`;
  if (notes) {
    message += `*Special Instructions:* ${notes}\n`;
  }
  message += `\n*🛒 ITEMS ORDERED:*\n`;
  
  state.cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - *x${item.quantity}* (${formatCurrency(item.price * item.quantity)})\n`;
  });
  
  message += `\n*Shipping:* ${shipping === 0 ? "Free" : formatCurrency(shipping)}`;
  message += `\n*Total Amount:* *${formatCurrency(grandTotal)}*\n\n`;
  message += `Please confirm my order and share shipping status. Thank you!`;

  const encodedText = encodeURIComponent(message);
  const whatsappNumber = "923435097981"; 
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

  whatsappButton.onclick = () => {
    window.open(whatsappUrl, "_blank");
    clearCart();
    closeModal("success-modal");
    showToast("Opening WhatsApp... Order Placed!");
  };

  const successCloseBtn = document.getElementById("btn-success-close");
  if (successCloseBtn) {
    successCloseBtn.onclick = () => {
      clearCart();
      closeModal("success-modal");
      showToast("Order completed! Cart cleared.");
    };
  }
}

// --- Toast Notifications System ---
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Remove toast after 3.5s
  setTimeout(() => {
    toast.style.animation = "slideInLeft 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3200);
}

// --- VIEW NAVIGATION STATE ---
function switchView(viewName) {
  state.currentView = viewName;
  const storefrontSections = [
    document.querySelector(".hero"),
    document.querySelector(".categories-sec"),
    document.querySelector(".catalog-sec"),
    document.querySelector("#care")
  ];
  const adminSection = document.getElementById("admin-section");
  const navLinks = document.querySelectorAll(".nav-links a");

  // Deactivate all nav links
  navLinks.forEach(link => link.classList.remove("active"));

  if (viewName === "admin") {
    // Hide storefront sections
    storefrontSections.forEach(sec => { if (sec) sec.style.display = "none"; });
    // Show admin section
    if (adminSection) adminSection.style.display = "block";
    // Mark admin link active
    const adminLink = document.getElementById("nav-admin-btn");
    if (adminLink) adminLink.classList.add("active");
    
    // Refresh admin tables
    renderAdminProducts();
  } else {
    // Show storefront sections
    storefrontSections.forEach(sec => {
      if (sec) {
        // Reset display type
        if (sec.classList.contains("hero") || sec.classList.contains("catalog-sec") || sec.classList.contains("categories-sec")) {
          sec.style.display = "";
        } else {
          sec.style.display = "block";
        }
      }
    });
    // Hide admin section
    if (adminSection) adminSection.style.display = "none";
    
    // Set active link in navbar
    if (viewName === "home") {
      const homeLink = document.getElementById("nav-home-btn");
      if (homeLink) homeLink.classList.add("active");
    } else if (viewName === "parrots") {
      const parrotLink = document.getElementById("nav-parrots-btn");
      if (parrotLink) parrotLink.classList.add("active");
    } else if (viewName === "accessories") {
      const accLink = document.getElementById("nav-acc-btn");
      if (accLink) accLink.classList.add("active");
    }
  }
}

// Helper to filter from external cards
function filterCategory(catName) {
  state.activeCategory = catName;
  
  // Update storefront category pills active styling
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach(pill => {
    if (pill.getAttribute("data-category") === catName) {
      pill.classList.add("active");
    } else {
      pill.classList.remove("active");
    }
  });

  switchView(catName === "all" ? "home" : catName);
  renderCatalog();
}

// --- ADMIN DASHBOARD CRUD AND CONTROLS ---

// Switch tabs inside Admin Panel (Manage vs Add)
function switchAdminTab(tabName) {
  const btnManage = document.getElementById("btn-tab-manage");
  const btnAdd = document.getElementById("btn-tab-add");
  const btnSiteImages = document.getElementById("btn-tab-site-images");
  const btnPassword = document.getElementById("btn-tab-password");
  const tabManageContent = document.getElementById("admin-tab-manage-content");
  const tabAddContent = document.getElementById("admin-tab-add-content");
  const tabSiteImagesContent = document.getElementById("admin-tab-site-images-content");
  const tabPasswordContent = document.getElementById("admin-tab-password-content");

  if (!btnManage || !btnAdd || !btnSiteImages || !btnPassword || !tabManageContent || !tabAddContent || !tabSiteImagesContent || !tabPasswordContent) return;

  const resetTab = (btn) => {
    btn.classList.remove("active");
    btn.style.color = "var(--text-secondary)";
    btn.style.backgroundColor = "transparent";
  };

  resetTab(btnManage);
  resetTab(btnAdd);
  resetTab(btnSiteImages);
  resetTab(btnPassword);
  tabManageContent.style.display = "none";
  tabAddContent.style.display = "none";
  tabSiteImagesContent.style.display = "none";
  tabPasswordContent.style.display = "none";

  if (tabName === "manage") {
    btnManage.classList.add("active");
    btnManage.style.color = "var(--accent)";
    btnManage.style.backgroundColor = "var(--accent-light)";
    tabManageContent.style.display = "block";
    renderAdminProducts();
  } else if (tabName === "site-images") {
    btnSiteImages.classList.add("active");
    btnSiteImages.style.color = "var(--accent)";
    btnSiteImages.style.backgroundColor = "var(--accent-light)";
    tabSiteImagesContent.style.display = "block";
    populateSiteImageForm();
  } else if (tabName === "password") {
    btnPassword.classList.add("active");
    btnPassword.style.color = "var(--accent)";
    btnPassword.style.backgroundColor = "var(--accent-light)";
    tabPasswordContent.style.display = "block";
  } else {
    btnAdd.classList.add("active");
    btnAdd.style.color = "var(--accent)";
    btnAdd.style.backgroundColor = "var(--accent-light)";
    tabAddContent.style.display = "block";
  }
}

// Toggle inputs for parrot specs vs accessory specs
function toggleFormSpecs(category) {
  const parrotBlock = document.getElementById("specs-parrot-block");
  const accBlock = document.getElementById("specs-acc-block");
  if (!parrotBlock || !accBlock) return;

  if (category === "parrots") {
    parrotBlock.style.display = "block";
    accBlock.style.display = "none";
  } else {
    parrotBlock.style.display = "none";
    accBlock.style.display = "block";
  }
}

function updateAdminCategoryList() {
  const container = document.getElementById("admin-existing-categories");
  if (!container) return;
  container.innerHTML = "";
  Object.entries(CATEGORY_LABELS).forEach(([key, label]) => {
    const chip = document.createElement("span");
    chip.textContent = label;
    chip.style.cssText = "padding:8px 14px;border-radius:9999px;background:rgba(6,182,212,0.12);color:var(--text-primary);font-size:13px;";
    container.appendChild(chip);
  });
}

function toggleCategoryPanel(show) {
  const panel = document.getElementById("admin-category-panel");
  if (!panel) return;
  panel.style.display = show ? "block" : "none";
  if (show) updateAdminCategoryList();
}

function addNewCategory(categoryName) {
  const cleanName = categoryName.trim();
  if (!cleanName) {
    showToast("Please enter a valid category name.");
    return;
  }

  const slug = cleanName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  if (!slug) {
    showToast("Please enter a valid category name.");
    return;
  }

  if (CATEGORY_LABELS[slug]) {
    showToast(`Category \"${cleanName}\" already exists.`);
    return;
  }

  CATEGORY_LABELS[slug] = cleanName;

  const prodCategory = document.getElementById("prod-category");
  if (prodCategory && !Array.from(prodCategory.options).some(opt => opt.value === slug)) {
    const option = document.createElement("option");
    option.value = slug;
    option.textContent = cleanName;
    prodCategory.appendChild(option);
  }

  const filterPills = document.querySelector(".filter-pills");
  if (filterPills && !filterPills.querySelector(`[data-category=\"${slug}\"]`)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-pill";
    button.dataset.category = slug;
    button.textContent = cleanName;
    button.onclick = () => filterCategory(slug);
    filterPills.appendChild(button);
  }

  updateAdminCategoryList();
  toggleCategoryPanel(false);
  showToast(`Category \"${cleanName}\" added.`);
}

function handleAdminPasswordChange(event) {
  event.preventDefault();
  const currentInput = document.getElementById("admin-current-pass");
  const newInput = document.getElementById("admin-new-pass");
  const confirmInput = document.getElementById("admin-confirm-pass");
  if (!currentInput || !newInput || !confirmInput) return;

  const currentValue = currentInput.value;
  const newValue = newInput.value;
  const confirmValue = confirmInput.value;

  if (currentValue !== getAdminPassword()) {
    showToast("Current password is incorrect.");
    return;
  }
  if (!newValue.trim()) {
    showToast("Please enter a new password.");
    return;
  }
  if (newValue !== confirmValue) {
    showToast("New passwords do not match.");
    return;
  }

  setAdminPassword(newValue);
  currentInput.value = "";
  newInput.value = "";
  confirmInput.value = "";
  showToast("Admin password updated successfully.");
}

// --- Image Upload: FileReader + Canvas Compression ---
function setImgUploadPreview(src) {
  const preview = document.getElementById("prod-image-preview");
  const placeholder = document.getElementById("img-upload-placeholder");
  const changeBtn = document.getElementById("img-change-btn");
  const hiddenInput = document.getElementById("prod-image");
  const zone = document.getElementById("img-upload-zone");

  if (!src) return;

  hiddenInput.value = src;
  if (preview) {
    preview.src = src;
    preview.style.display = "block";
  }
  if (placeholder) placeholder.style.display = "none";
  if (changeBtn) changeBtn.style.display = "inline-block";
  if (zone) {
    zone.style.borderColor = "var(--accent)";
    zone.style.backgroundColor = "var(--accent-light)";
  }
}

function clearImgUploadPreview() {
  const preview = document.getElementById("prod-image-preview");
  const placeholder = document.getElementById("img-upload-placeholder");
  const changeBtn = document.getElementById("img-change-btn");
  const hiddenInput = document.getElementById("prod-image");
  const fileInput = document.getElementById("prod-image-file");
  const zone = document.getElementById("img-upload-zone");

  if (hiddenInput) hiddenInput.value = "";
  if (fileInput) fileInput.value = "";
  if (preview) { preview.src = ""; preview.style.display = "none"; }
  if (placeholder) placeholder.style.display = "block";
  if (changeBtn) changeBtn.style.display = "none";
  if (zone) {
    zone.style.borderColor = "";
    zone.style.backgroundColor = "";
  }
}

function compressAndLoadImage(file) {
  const MAX_DIM = 800; // Max width or height in pixels
  const QUALITY = 0.75; // JPEG quality (0 to 1)

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      // Draw onto canvas, scaled down if necessary
      let w = img.width;
      let h = img.height;
      if (w > MAX_DIM || h > MAX_DIM) {
        if (w > h) {
          h = Math.round((h * MAX_DIM) / w);
          w = MAX_DIM;
        } else {
          w = Math.round((w * MAX_DIM) / h);
          h = MAX_DIM;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);

      // Get compressed data URL
      const compressed = canvas.toDataURL("image/jpeg", QUALITY);
      setImgUploadPreview(compressed);
      showToast("Image loaded & compressed successfully!");
    };
    img.onerror = () => showToast("Could not read that image file. Try another.");
    img.src = e.target.result;
  };
  reader.onerror = () => showToast("File read error. Please try again.");
  reader.readAsDataURL(file);
}

function handleFileDrop(e) {
  e.preventDefault();
  e.stopPropagation();
  const zone = document.getElementById("img-upload-zone");
  if (zone) zone.style.borderColor = "";
  const files = e.dataTransfer ? e.dataTransfer.files : null;
  if (files && files[0]) {
    if (!files[0].type.startsWith("image/")) {
      showToast("Please drop an image file (JPG, PNG, WEBP).");
      return;
    }
    compressAndLoadImage(files[0]);
  }
}

// Set a preset asset path and preview it
function setImgPreset(path) {
  setImgUploadPreview(path);
  showToast("Stock image selected!");
}


// Reset the listing form fields (clear form and preview)
function resetAdminForm() {
  const form = document.getElementById("admin-product-form");
  if (form) form.reset();

  const editId = document.getElementById("edit-product-id");
  if (editId) editId.value = "";

  clearImgUploadPreview();

  const cancelBtn = document.getElementById("btn-cancel-edit");
  if (cancelBtn) cancelBtn.style.display = "none";

  const formTitle = document.getElementById("admin-form-title");
  if (formTitle) formTitle.textContent = "List a New Product / Parrot";

  const saveBtn = document.getElementById("btn-save-prod");
  if (saveBtn) saveBtn.textContent = "Save Product";

  toggleFormSpecs("parrots");
}


// Save or Update Product inside Admin Panel
function handleAdminFormSubmit(e) {
  e.preventDefault();

  const editId = document.getElementById("edit-product-id").value;
  const name = document.getElementById("prod-name").value.trim();
  const category = document.getElementById("prod-category").value;
  const price = parseFloat(document.getElementById("prod-price").value);
  const badge = document.getElementById("prod-badge").value;
  const image = document.getElementById("prod-image").value;
  const desc = document.getElementById("prod-desc").value.trim();

  if (!name || isNaN(price) || !image || !desc) {
    showToast("Please fill all required fields");
    return;
  }

  // Build specs object based on category
  let specs = {};
  if (category === "parrots") {
    specs = {
      scientific: document.getElementById("spec-scientific").value || "N/A",
      age: document.getElementById("spec-age").value || "N/A",
      temperament: document.getElementById("spec-temperament").value || "N/A",
      lifespan: document.getElementById("spec-lifespan").value || "N/A",
      diet: document.getElementById("spec-diet").value || "N/A"
    };
  } else {
    specs = {
      brand: document.getElementById("spec-brand").value || "N/A",
      weight: document.getElementById("spec-weight").value || "N/A",
      benefits: document.getElementById("spec-benefits").value || "N/A",
      origin: document.getElementById("spec-origin").value || "N/A",
      expiry: document.getElementById("spec-expiry").value || "N/A"
    };
  }

  const categoryLabel = CATEGORY_LABELS[category] || formatCategoryLabel(category);

  if (editId) {
    const idx = PRODUCTS.findIndex(p => p.id === editId);
    if (idx !== -1) {
      PRODUCTS[idx] = {
        id: editId,
        name,
        category,
        categoryLabel,
        price,
        priceFormatted: formatCurrency(price),
        image,
        badge,
        desc,
        specs
      };
      saveProducts();
      showToast(`Updated "${name}" successfully!`);
    }
  } else {
    const newId = `${category}-custom-${Date.now()}`;
    const newProduct = {
      id: newId,
      name,
      category,
      categoryLabel,
      price,
      priceFormatted: formatCurrency(price),
      image,
      badge,
      desc,
      specs
    };
    PRODUCTS.push(newProduct);
    saveProducts();
    showToast(`Added "${name}" to store listings!`);
  }

  resetAdminForm();
  renderCatalog();
  switchAdminTab("manage");
}

// Edit product handler (populate form for editing)
function editAdminProduct(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById("edit-product-id").value = p.id;
  document.getElementById("prod-name").value = p.name;
  document.getElementById("prod-category").value = p.category;
  document.getElementById("prod-price").value = p.price;
  document.getElementById("prod-badge").value = p.badge || "";
  document.getElementById("prod-image").value = p.image;
  document.getElementById("prod-desc").value = p.desc;

  // Preview image (handles both dataURL and path)
  setImgUploadPreview(p.image);

  // Toggle specifications category view
  toggleFormSpecs(p.category);

  // Populate specs
  if (p.category === "parrots") {
    document.getElementById("spec-scientific").value = p.specs.scientific || "";
    document.getElementById("spec-age").value = p.specs.age || "";
    document.getElementById("spec-temperament").value = p.specs.temperament || "";
    document.getElementById("spec-lifespan").value = p.specs.lifespan || "";
    document.getElementById("spec-diet").value = p.specs.diet || "";
  } else {
    document.getElementById("spec-brand").value = p.specs.brand || "";
    document.getElementById("spec-weight").value = p.specs.weight || "";
    document.getElementById("spec-benefits").value = p.specs.benefits || "";
    document.getElementById("spec-origin").value = p.specs.origin || "";
    document.getElementById("spec-expiry").value = p.specs.expiry || "";
  }

  // Change heading title & show cancel
  const formTitle = document.getElementById("admin-form-title");
  if (formTitle) formTitle.textContent = `Edit Product: ${p.name}`;
  const saveBtn = document.getElementById("btn-save-prod");
  if (saveBtn) saveBtn.textContent = "Save Changes";
  const cancelBtn = document.getElementById("btn-cancel-edit");
  if (cancelBtn) cancelBtn.style.display = "inline-block";

  // Switch to Form Tab
  switchAdminTab("add");
}

// Delete product CRUD handler
function deleteAdminProduct(id) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  if (confirm(`Are you sure you want to delete the product "${p.name}"?`)) {
    PRODUCTS = PRODUCTS.filter(prod => prod.id !== id);
    saveProducts();
    renderCatalog();
    renderAdminProducts();
    showToast(`Product "${p.name}" deleted.`);
  }
}

// Draw lists of items inside admin manager
function renderAdminProducts() {
  const container = document.getElementById("admin-products-list");
  if (!container) return;

  container.innerHTML = "";

  // Update statistics values
  const countTotal = PRODUCTS.length;
  const countParrots = PRODUCTS.filter(p => p.category === "parrots").length;
  const countAccessories = PRODUCTS.filter(p => p.category === "accessories").length;

  const statTotal = document.getElementById("admin-stat-total");
  const statParrots = document.getElementById("admin-stat-parrots");
  const statAccessories = document.getElementById("admin-stat-accessories");

  if (statTotal) statTotal.textContent = countTotal;
  if (statParrots) statParrots.textContent = countParrots;
  if (statAccessories) statAccessories.textContent = countAccessories;

  if (PRODUCTS.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="6" style="padding: 30px; text-align: center; color: var(--text-secondary);">
          No products listed yet. Go to "Add New Product" tab to list your first item.
        </td>
      </tr>
    `;
    return;
  }

  PRODUCTS.forEach(p => {
    const tr = document.createElement("tr");
    tr.style.borderBottom = "1px solid var(--border-color)";
    
    tr.innerHTML = `
      <td style="padding: 16px 24px;">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/50x50?text=Pet'" style="width: 44px; height: 44px; border-radius: var(--radius-sm); object-fit: cover; border: 1px solid var(--border-color);">
      </td>
      <td style="padding: 16px 24px; font-weight: 600;">${p.name}</td>
      <td style="padding: 16px 24px; font-size: 14px; color: var(--text-secondary); text-transform: capitalize;">${p.category}</td>
      <td style="padding: 16px 24px; font-weight: 700; color: var(--accent);">${formatCurrency(p.price)}</td>
      <td style="padding: 16px 24px;">
        <span style="font-size: 12px; font-weight:700; padding: 2px 8px; border-radius: 4px; background-color: var(--bg-tertiary); display: ${p.badge ? 'inline-block' : 'none'};">${p.badge || ""}</span>
      </td>
      <td style="padding: 16px 24px;">
        <div style="display: flex; gap: 8px;">
          <button class="btn-preset-chip" onclick="editAdminProduct('${p.id}')" style="background-color: var(--accent-light); color: var(--accent); padding: 6px 12px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 600;">Edit</button>
          <button class="btn-preset-chip" onclick="deleteAdminProduct('${p.id}')" style="background-color: rgba(239, 68, 68, 0.1); color: #ef4444; padding: 6px 12px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 600;">Delete</button>
        </div>
      </td>
    `;
    container.appendChild(tr);
  });
}

// --- Bind Event Listeners ---
function bindEvents() {
  // Theme toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }

  // Category filter pills on Storefront
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", (e) => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeCategory = pill.getAttribute("data-category");
      renderCatalog();
    });
  });

  // Search input on Storefront
  const searchInput = document.getElementById("catalog-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });
  }

  // Sorting drop-down on Storefront
  const sortSelect = document.getElementById("catalog-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });
  }

  // Checkout form submit
  const checkForm = document.getElementById("checkout-form");
  if (checkForm) {
    checkForm.addEventListener("submit", submitOrder);
  }

  // --- Nav links routing links ---
  const homeBtn = document.getElementById("nav-home-btn");
  const logoBtn = document.getElementById("nav-logo-btn");
  const parrotsBtn = document.getElementById("nav-parrots-btn");
  const accBtn = document.getElementById("nav-acc-btn");
  const adminBtn = document.getElementById("nav-admin-btn");
  const backBtn = document.getElementById("admin-back-btn");

  if (homeBtn) homeBtn.onclick = () => switchView("home");
  if (logoBtn) logoBtn.onclick = (e) => { e.preventDefault(); switchView("home"); };
  if (parrotsBtn) parrotsBtn.onclick = () => filterCategory("parrots");
  if (accBtn) accBtn.onclick = () => filterCategory("accessories");
  
  if (adminBtn) {
    adminBtn.onclick = (e) => {
      e.preventDefault();
      // Secure login with simple passcode prompt
      const code = prompt("Enter Admin Passcode to view dashboard:", "");
      if (code !== null && isAdminPasscodeValid(code)) {
        if (code.trim() === DEFAULT_ADMIN_PASSWORD) {
          setAdminPassword(DEFAULT_ADMIN_PASSWORD);
        }
        switchView("admin");
        showToast("Logged in to Admin Dashboard.");
      } else {
        alert("Access Denied. Invalid Passcode.");
      }
    };
  }
  
  if (backBtn) backBtn.onclick = () => switchView("home");
  // Admin Add button in header (new)
  const adminAddBtn = document.getElementById("admin-add-btn");
  if (adminAddBtn) adminAddBtn.onclick = () => switchAdminTab("add");

  const adminPasswordBtn = document.getElementById("btn-tab-password");
  if (adminPasswordBtn) adminPasswordBtn.onclick = () => switchAdminTab("password");

  const adminCategoryToggleBtn = document.getElementById("admin-category-toggle-btn");
  const adminCategoryCloseBtn = document.getElementById("admin-category-close-btn");
  const adminCategoryForm = document.getElementById("admin-category-form");

  if (adminCategoryToggleBtn) adminCategoryToggleBtn.onclick = () => toggleCategoryPanel(true);
  if (adminCategoryCloseBtn) adminCategoryCloseBtn.onclick = () => toggleCategoryPanel(false);
  if (adminCategoryForm) {
    adminCategoryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("new-category-name");
      if (!nameInput) return;
      addNewCategory(nameInput.value);
      nameInput.value = "";
    });
  }

  // --- Category card home links ---
  const homeCardParrots = document.getElementById("cat-card-parrots");
  const homeCardAcc = document.getElementById("cat-card-acc");

  if (homeCardParrots) {
    homeCardParrots.onclick = () => {
      filterCategory("parrots");
      window.location.hash = "catalog";
    };
  }
  if (homeCardAcc) {
    homeCardAcc.onclick = () => {
      filterCategory("accessories");
      window.location.hash = "catalog";
    };
  }

  // --- Admin tabs handlers ---
  const btnManage = document.getElementById("btn-tab-manage");
  const btnAdd = document.getElementById("btn-tab-add");
  const btnSiteImages = document.getElementById("btn-tab-site-images");
  if (btnManage) btnManage.onclick = () => switchAdminTab("manage");
  if (btnAdd) btnAdd.onclick = () => switchAdminTab("add");
  if (btnSiteImages) btnSiteImages.onclick = () => switchAdminTab("site-images");
  const btnPassword = document.getElementById("btn-tab-password");
  if (btnPassword) btnPassword.onclick = () => switchAdminTab("password");

  const adminSiteImagesForm = document.getElementById("admin-site-images-form");
  if (adminSiteImagesForm) {
    adminSiteImagesForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const images = {
        hero: document.getElementById("site-img-hero-url").value.trim() || DEFAULT_SITE_IMAGES.hero,
        heroSecondary: document.getElementById("site-img-hero-secondary-url").value.trim() || DEFAULT_SITE_IMAGES.heroSecondary,
        care1: document.getElementById("site-img-care-1-url").value.trim() || DEFAULT_SITE_IMAGES.care1,
        care2: document.getElementById("site-img-care-2-url").value.trim() || DEFAULT_SITE_IMAGES.care2,
        care3: document.getElementById("site-img-care-3-url").value.trim() || DEFAULT_SITE_IMAGES.care3
      };
      saveSiteImages(images);
      populateSiteImageForm();
      showToast("Site images updated successfully.");
    });
  }

  const adminPasswordForm = document.getElementById("admin-password-form");
  if (adminPasswordForm) {
    adminPasswordForm.addEventListener("submit", handleAdminPasswordChange);
  }

  ["hero", "heroSecondary", "care1", "care2", "care3"].forEach((key) => {
    const urlInput = document.getElementById(`site-img-${key}-url`);
    const preview = document.getElementById(`site-img-${key}-preview`);
    const fileInput = document.getElementById(`site-img-${key}-file`);

    if (urlInput && preview) {
      urlInput.addEventListener("input", (e) => {
        preview.src = e.target.value || DEFAULT_SITE_IMAGES[key];
      });
    }

    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showToast("Please choose an image file.");
          return;
        }
        const reader = new FileReader();
        reader.onload = function(loadEvent) {
          const dataUrl = loadEvent.target.result;
          if (urlInput) urlInput.value = dataUrl;
          if (preview) preview.src = dataUrl;
        };
        reader.readAsDataURL(file);
      });
    }
  });

  // Form specs toggling on category change
  const selectCat = document.getElementById("prod-category");
  if (selectCat) {
    selectCat.addEventListener("change", (e) => {
      toggleFormSpecs(e.target.value);
    });
  }

  // Admin form submit handler
  const adminForm = document.getElementById("admin-product-form");
  if (adminForm) {
    adminForm.addEventListener("submit", handleAdminFormSubmit);
  }

  // File input change (select image from file explorer)
  const fileInput = document.getElementById("prod-image-file");
  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        compressAndLoadImage(e.target.files[0]);
      }
    });
  }
}

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  initializeAdminPassword();
  loadProducts();
  initTheme();
  loadCart();
  renderCatalog();
  bindEvents();
  applySiteImages(loadSiteImages());
});
