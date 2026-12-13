/* ==========================================
   LUMINA E-COMMERCE JAVASCRIPT
   Interactive Cart, Wishlist, Search, Currency,
   Filters, Quick View & Checkout Simulation
   ========================================== */

/* PRODUCTS DATA */
const products = [
    {
        id: 1,
        name: "Lumina Horizon Pro Wireless Headphones",
        category: "Audio",
        price: 299.00,
        originalPrice: 349.00,
        rating: 4.9,
        reviews: 142,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
        description: "Studio-grade active noise cancellation with 40-hour battery life, custom titanium acoustic drivers, and memory foam earcups for ultimate comfort.",
        colors: ["#0f172a", "#cbd5e1", "#b45309"],
        featured: true
    },
    {
        id: 2,
        name: "Aura Minimalist Smart Desk Lamp",
        category: "Lifestyle",
        price: 129.00,
        originalPrice: 159.00,
        rating: 4.8,
        reviews: 98,
        badge: "New",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop",
        description: "Adaptive color temperature desk lamp with wireless Qi smartphone charging base and touch-sensitive brightness controls.",
        colors: ["#1e293b", "#ffffff", "#94a3b8"],
        featured: true
    },
    {
        id: 3,
        name: "Apex Series Titanium Smartwatch",
        category: "Wearables",
        price: 389.00,
        originalPrice: 429.00,
        rating: 4.7,
        reviews: 215,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
        description: "Aerospace-grade titanium case with AMOLED sapphire display, advanced ECG heart rate monitoring, and 7-day battery life.",
        colors: ["#334155", "#b45309", "#0f172a"],
        featured: true
    },
    {
        id: 4,
        name: "Kinetic Ergonomic Travel Tumbler",
        category: "Accessories",
        price: 48.00,
        originalPrice: 60.00,
        rating: 4.9,
        reviews: 310,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop",
        description: "Double-wall vacuum insulated stainless steel tumbler that keeps your beverage ice cold for 24 hours or steaming hot for 12 hours.",
        colors: ["#2563eb", "#10b981", "#0f172a", "#f59e0b"],
        featured: true
    },
    {
        id: 5,
        name: "Pulse True Wireless Earbuds",
        category: "Audio",
        price: 159.00,
        originalPrice: 189.00,
        rating: 4.6,
        reviews: 84,
        badge: "",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop",
        description: "Immersive spatial audio with transparency mode, IPX5 water resistance, and crystal-clear triple microphone call quality.",
        colors: ["#0f172a", "#ffffff"],
        featured: false
    },
    {
        id: 6,
        name: "Nomad Leather Tech Organizer",
        category: "Accessories",
        price: 85.00,
        originalPrice: 110.00,
        rating: 4.8,
        reviews: 126,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
        description: "Full-grain vegetable tanned Italian leather pouch designed to keep your cables, chargers, and EDC accessories impeccably organized.",
        colors: ["#78350f", "#1e293b", "#b45309"],
        featured: false
    },
    {
        id: 7,
        name: "Solace Ambient Aroma Diffuser",
        category: "Lifestyle",
        price: 75.00,
        originalPrice: 95.00,
        rating: 4.7,
        reviews: 64,
        badge: "",
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop",
        description: "Ultra-quiet ultrasonic essential oil diffuser with soothing warm LED flame simulation and automatic safety shut-off.",
        colors: ["#ffffff", "#1e293b"],
        featured: false
    },
    {
        id: 8,
        name: "PulseFit Fitness Tracker Band",
        category: "Wearables",
        price: 99.00,
        originalPrice: 120.00,
        rating: 4.5,
        reviews: 175,
        badge: "New",
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=800&auto=format&fit=crop",
        description: "Slim profile fitness band tracking sleep quality, blood oxygen saturation (SpO2), stress levels, and 20+ sports modes.",
        colors: ["#0f172a", "#2563eb", "#10b981"],
        featured: false
    }
];

/* STATE MANAGEMENT */
let cart = JSON.parse(localStorage.getItem('lumina_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('lumina_wishlist')) || [];
let currentCurrency = 'USD';
let currencyRates = { USD: 1, EUR: 0.92, GBP: 0.79 };
let currencySymbols = { USD: '$', EUR: '€', GBP: '£' };
let appliedDiscount = null; // { code: 'LUMINA10', percent: 10 }

/* DOM ELEMENTS */
const productsGrid = document.getElementById('productsGrid');
const cartBadge = document.getElementById('cartBadge');
const wishlistBadge = document.getElementById('wishlistBadge');
const cartDrawer = document.getElementById('cartDrawer');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartBtn = document.getElementById('cartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const closeCart = document.getElementById('closeCart');
const closeWishlist = document.getElementById('closeWishlist');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const wishlistItemsContainer = document.getElementById('wishlistItemsContainer');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountHeader = document.getElementById('cartCountHeader');
const wishlistCountHeader = document.getElementById('wishlistCountHeader');
const shippingProgressBar = document.getElementById('shippingProgressBar');
const freeShippingText = document.getElementById('freeShippingText');
const currencySelector = document.getElementById('currencySelector');

/* INITIALIZATION */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
    updateWishlistUI();
    initEventListeners();
    initCountdown();
});

/* CURRENCY FORMATTER */
function formatPrice(amountInUSD) {
    let rate = currencyRates[currentCurrency] || 1;
    let symbol = currencySymbols[currentCurrency] || '$';
    let converted = amountInUSD * rate;
    return `${symbol}${converted.toFixed(2)}`;
}

/* RENDER PRODUCTS */
function renderProducts(itemsToRender) {
    if (!productsGrid) return;
    
    if (itemsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; color: #94a3b8; margin-bottom: 1rem;"></i>
                <h3 style="font-size: 1.2rem; color: #1e293b;">No products found</h3>
                <p style="color: #64748b;">Try adjusting your filter or search query.</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = itemsToRender.map(product => {
        let isWishlisted = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card" data-id="${product.id}">
                ${product.badge ? `<span class="product-badge ${product.badge === 'Sale' ? 'sale' : ''}">${product.badge}</span>` : ''}
                <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Save to Wishlist">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <div class="product-img-wrapper" onclick="openQuickView(${product.id})">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <button class="product-quick-view">Quick View</button>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${product.rating} (${product.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <div class="product-prices">
                            <span class="current-price">${formatPrice(product.price)}</span>
                            ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                        </div>
                        <button class="add-to-cart-card" onclick="addToCart(${product.id})" aria-label="Add to Bag">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* CART LOGIC */
function addToCart(productId, quantity = 1) {
    let product = products.find(p => p.id === productId);
    if (!product) return;

    let existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({ ...product, quantity: quantity });
    }

    saveCart();
    updateCartUI();
    showToast('Added to bag', `${product.name} was added to your shopping bag.`);
    openCartDrawer();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    let item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('lumina_cart', JSON.stringify(cart));
}

function updateCartUI() {
    let totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalCount;
    cartCountHeader.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-state">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Your bag is currently empty.</p>
                <button class="btn btn-primary" onclick="closeCartDrawer()">Start Shopping</button>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-actions">
                    <div class="qty-selector">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                        <input type="text" class="qty-input" value="${item.quantity}" readonly>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    // Calculate subtotal
    let subtotalUSD = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotalEl.textContent = formatPrice(subtotalUSD);

    // Free shipping threshold ($75)
    let thresholdUSD = 75;
    let diffUSD = thresholdUSD - subtotalUSD;
    let progressPercent = Math.min((subtotalUSD / thresholdUSD) * 100, 100);
    shippingProgressBar.style.width = `${progressPercent}%`;

    if (diffUSD <= 0) {
        freeShippingText.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success);"></i> You qualify for Free Express Shipping!`;
        document.getElementById('shippingCost').textContent = 'FREE';
    } else {
        freeShippingText.textContent = `Add ${formatPrice(diffUSD)} more for Free Express Shipping`;
        document.getElementById('shippingCost').textContent = formatPrice(10);
    }

    // Discount calculations
    let discountUSD = 0;
    if (appliedDiscount) {
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('discountName').textContent = appliedDiscount.code;
        discountUSD = (subtotalUSD * appliedDiscount.percent) / 100;
        document.getElementById('discountAmount5'] || document.getElementById('discountAmount')).textContent = `-${formatPrice(discountUSD)}`;
    } else {
        document.getElementById('discountRow').style.display = 'none';
    }

    let shippingUSD = diffUSD <= 0 ? 0 : 10;
    let totalUSD = Math.max(0, subtotalUSD - discountUSD + (diffUSD <= 0 ? 0 : 10));
    cartTotalEl.textContent = formatPrice(totalUSD);
}

/* WISHLIST LOGIC */
function toggleWishlist(productId) {
    let product = products.find(p => p.id === productId);
    if (!product) return;

    let index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist', `${product.name} removed from your saved items.`);
    } else {
        wishlist.push(product);
        showToast('Saved to wishlist', `${product.name} added to your wishlist.`);
    }

    localStorage.setItem('lumina_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts(products); // re-render to update heart buttons
}

function updateWishlistUI() {
    wishlistBadge.textContent = wishlist.length;
    wishlistCountHeader.textContent = wishlist.length;

    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="empty-cart-state">
                <i class="fa-regular fa-heart"></i>
                <p>Your wishlist is currently empty.</p>
                <button class="btn btn-primary" onclick="closeWishlistDrawer()">Explore Products</button>
            </div>
        `;
        return;
    }

    wishlistItemsContainer.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <button class="btn btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">Move to Bag</button>
                    <button class="remove-item-btn" onclick="toggleWishlist(${item.id})" title="Remove"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

/* DRAWERS & MODALS */
function openCartDrawer() {
    cartDrawer.classList.add('active');
    drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartDrawer.classList.remove('active');
    drawerBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openWishlistDrawer() {
    wishlistDrawer.classList.add('active');
    drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWishlistDrawer() {
    wishlistDrawer.classList.remove('active');
    drawerBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/* QUICK VIEW MODAL */
function openQuickView(productId) {
    let product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    const backdrop = document.getElementById('modalBackdrop');

    content.innerHTML = `
        <div class="quick-view-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="quick-view-details">
            <span class="product-category">${product.category}</span>
            <h2>${product.name}</h2>
            <div class="product-rating">
                <i class="fa-solid fa-star"></i>
                <span>${product.rating} (${product.reviews} customer reviews)</span>
            </div>
            <div class="product-prices">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
            <p>${product.description}</p>
            
            ${product.colors && product.colors.length > 0 ? `
                <div class="product-options">
                    <label>Color Finish:</label>
                    <div class="color-options">
                        ${product.colors.map((c, i) => `
                            <div class="color-dot ${i === 0 ? 'active' : ''}" style="background-color: ${c};" onclick="selectColor(this)"></div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Bag — ${formatPrice(product.price)}</button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.querySelectorAll('.modal-backdrop').forEach(b => b.classList.remove('active'));
    document.body.style.overflow = 'auto';
}

function selectColor(el) {
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    el.classList.add('active');
}

/* TOAST NOTIFICATION */
function showToast(title, message) {
    const toast = document.getElementById('toastNotification');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMessage').textContent = message;

    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3500);
}

/* COUNTDOWN TIMER */
function initCountdown() {
    // 2 days from now
    let countDownDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000);

    setInterval(() => {
        let now = new Date().getTime();
        let distance = countDownDate - now;

        if (distance < 0) return;

        let days = Math.floor(distance / (1000 * 60 * 60 * 24));
        let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

/* EVENT LISTENERS & FILTERS */
function initEventListeners() {
    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn?.addEventListener('click', () => navMenu.classList.add('active'));
    closeMenuBtn?.addEventListener('click', () => navMenu.classList.remove('active'));

    // Cart & Wishlist Drawers
    cartBtn?.addEventListener('click', openCartDrawer);
    wishlistBtn?.addEventListener('click', openWishlistDrawer);
    closeCart?.addEventListener('click', closeCartDrawer);
    closeWishlist?.addEventListener('click', closeWishlistDrawer);
    drawerBackdrop?.addEventListener('click', () => {
        closeCartDrawer();
        closeWishlistDrawer();
    });

    // Search Overlay
    const searchTrigger = document.getElementById('searchTrigger');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResultsPreview = document.getElementById('searchResultsPreview');

    searchTrigger?.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });
    closeSearch?.addEventListener('click', () => searchOverlay.classList.remove('active'));

    searchInput?.addEventListener('input', (e) => {
        let query = e.target.value.toLowerCase().trim();
        if (!query) {
            searchResultsPreview.innerHTML = '';
            return;
        }
        let matches = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        
        searchResultsPreview.innerHTML = matches.map(p => `
            <div class="search-result-item" onclick="openQuickView(${p.id}); searchOverlay.classList.remove('active');">
                <img src="${p.image}" alt="${p.name}">
                <div class="search-result-info">
                    <h4>${p.name}</h4>
                    <span>${formatPrice(p.price)}</span>
                </div>
            </div>
        `).join('') || `<p style="color: #94a3b8; text-align: center; padding: 1rem;">No results found for "${query}"</p>`;
    });

    // Suggestion tags in search
    document.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.getAttribute('data-query');
            searchInput.dispatchEvent(new Event('input'));
        });
    });

    // Filtering tabs
    const filterButtons = document.querySelectorAll('.filter-btn, .category-card');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            let category = btn.getAttribute('data-category');
            
            // Highlight active filter tab
            document.querySelectorAll('.filter-btn').forEach(b => {
                if (b.getAttribute('data-filter') === category) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });

            if (category === 'all') {
                renderProducts(products);
            } else {
                let filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }

            // Scroll to shop if clicked from category card
            if (btn.classList.contains('category-card')) {
                document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    sortSelect?.addEventListener('change', (e) => {
        let val = e.target.value;
        let sorted = [...products];

        if (val === 'price-low') {
            sorted.sort((a, b) => a.price - b.price);
        } else if (val === 'price-high') {
            sorted.sort((a, b) => b.price - a.price);
        } else if (val === 'rating') {
            sorted.sort((a, b) => b.rating - a.rating);
        } else {
            sorted.sort((a, b) => a.id - b.id);
        }
        renderProducts(sorted);
    });

    // Currency Selector
    currencySelector?.addEventListener('change', (e) => {
        currentCurrency = e.target.value;
        renderProducts(products);
        updateCartUI();
        updateWishlistUI();
    });

    // Coupon Apply
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    const couponInput = document.getElementById('couponInput');
    applyCouponBtn?.addEventListener('click', () => {
        let code = couponInput.value.trim().toUpperCase();
        if (code === 'LUMINA10' || code === 'WELCOME10') {
            appliedDiscount = { code: code, percent: 10 };
            showToast('Discount applied', '10% off coupon successfully applied!');
            updateCartUI();
        } else if (code === 'LUMINA20') {
            appliedDiscount = { code: code, percent: 20 };
            showToast('Discount applied', '20% off coupon successfully applied!');
            updateCartUI();
        } else {
            alert('Invalid discount code. Try LUMINA10');
        }
    });

    // Spotlight Buy Button
    const spotlightBuyBtn = document.getElementById('spotlightBuyBtn');
    spotlightBuyBtn?.addEventListener('click', (e) => {
        let id = parseInt(e.target.getAttribute('data-id'));
        addToCart(id);
    });

    // User Account Modal
    const userBtn = document.getElementById('userBtn');
    const accountModal = document.getElementById('accountModal');
    const closeAccountModal = document.getElementById('closeAccountModal');
    const accountBackdrop = document.getElementById('accountBackdrop');

    userBtn?.addEventListener('click', () => {
        accountModal.classList.add('active');
        accountBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    [closeAccountModal, accountBackdrop].forEach(el => {
        el?.addEventListener('click', () => {
            accountModal.classList.remove('active');
            accountBackdrop.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Account Modal Tabs
    document.querySelectorAll('.acct-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.acct-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.acct-form').forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            let targetTab = tab.getAttribute('data-tab');
            document.getElementById(`${targetTab}Form`)?.classList.add('active');
        });
    });

    // Login & Register Form submissions
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Welcome back!', 'Successfully signed in to your account.');
    });

    document.getElementById('registerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Account Created!', 'Welcome to the Lumina Club.');
    });

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        let email = document.getElementById('newsletterEmail').value;
        showToast('Successfully Subscribed!', `Check ${email} for your 15% discount code.`);
        document.getElementById('newsletterEmail').value = '';
    });

    // Checkout Simulation
    const checkoutBtn = document.getElementById('checkoutBtn');
    const successModal = document.getElementById('successModal');
    const closeSuccessModal = document.getElementById('closeSuccessModal');

    checkoutBtn?.addEventListener('click', () => {
        if (cart.length === 0) return;
        closeCartDrawer();
        
        let orderNum = '#LUM-' + Math.floor(10000 + Math.random() * 90000);
        document.getElementById('orderNumberText').textContent = orderNum;
        
        let summaryHTML = `<strong>Items ordered:</strong> ${cart.reduce((s, i) => s + i.quantity, 0)} items<br>
                           <strong>Total charged:</strong> ${cartTotalEl.textContent}<br>
                           <strong>Shipping Address:</strong> 450 Broadway, New York, NY`;
        document.getElementById('successOrderSummary').innerHTML = summaryHTML;

        successModal.classList.add('active');
        document.getElementById('modalBackdrop').classList.add('active');

        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();
    });

    closeSuccessModal?.addEventListener('click', () => {
        closeModal();
    });

    // Modal backdrops
    document.getElementById('modalBackdrop')?.addEventListener('click', closeModal);
    document.getElementById('closeModal')?.addEventListener('click', closeModal);
}
