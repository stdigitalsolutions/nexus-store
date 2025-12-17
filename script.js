// Product Data with actual image URLs
const products = [
    // Electronics
    {
        id: 1,
        name: "MacBook Pro 16\"",
        category: "electronics",
        price: 2399.99,
        oldPrice: 2599.99,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Apple M2 Pro chip, 16GB RAM, 512GB SSD, Liquid Retina XDR display.",
        rating: 4.8,
        stock: 15,
        badge: "BESTSELLER"
    },
    {
        id: 2,
        name: "Sony WH-1000XM5",
        category: "electronics",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Industry-leading noise cancellation with 30-hour battery life.",
        rating: 4.7,
        stock: 25,
        badge: "NEW"
    },
    {
        id: 3,
        name: "iPhone 15 Pro",
        category: "electronics",
        price: 999.99,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Titanium design, A17 Pro chip, Pro camera system.",
        rating: 4.9,
        stock: 30,
        badge: "HOT"
    },
    {
        id: 4,
        name: "Samsung 4K TV",
        category: "electronics",
        price: 899.99,
        oldPrice: 1099.99,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "65-inch 4K UHD Smart TV with Quantum Dot Technology.",
        rating: 4.6,
        stock: 12,
        badge: "SALE"
    },
    {
        id: 5,
        name: "DJI Mini 3 Pro",
        category: "electronics",
        price: 759.99,
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Lightweight drone with 4K camera and obstacle sensing.",
        rating: 4.8,
        stock: 8,
        badge: "TRENDING"
    },
    // Fashion
    {
        id: 6,
        name: "Premium Leather Jacket",
        category: "fashion",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Genuine leather jacket with modern slim fit design.",
        rating: 4.5,
        stock: 20,
        badge: "PREMIUM"
    },
    {
        id: 7,
        name: "Designer Sneakers",
        category: "fashion",
        price: 189.99,
        oldPrice: 229.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Limited edition designer sneakers with premium comfort.",
        rating: 4.7,
        stock: 18,
        badge: "SALE"
    },
    {
        id: 8,
        name: "Luxury Watch",
        category: "fashion",
        price: 1299.99,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Swiss automatic movement with sapphire crystal.",
        rating: 4.9,
        stock: 5,
        badge: "LUXURY"
    },
    {
        id: 9,
        name: "Designer Handbag",
        category: "fashion",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Italian leather handbag with gold hardware.",
        rating: 4.6,
        stock: 10,
        badge: "NEW"
    },
    {
        id: 10,
        name: "Cashmere Sweater",
        category: "fashion",
        price: 179.99,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "100% Mongolian cashmere, soft and warm.",
        rating: 4.8,
        stock: 25,
        badge: "PREMIUM"
    },
    // Home & Living
    {
        id: 11,
        name: "Modern Sofa Set",
        category: "home",
        price: 1299.99,
        oldPrice: 1599.99,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "3-piece modern sofa set with premium fabric.",
        rating: 4.7,
        stock: 7,
        badge: "SALE"
    },
    {
        id: 12,
        name: "Smart Home Hub",
        category: "home",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Control your entire smart home with voice commands.",
        rating: 4.6,
        stock: 22,
        badge: "SMART"
    },
    {
        id: 13,
        name: "Espresso Machine",
        category: "home",
        price: 599.99,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Professional grade espresso machine for home use.",
        rating: 4.8,
        stock: 14,
        badge: "BESTSELLER"
    },
    {
        id: 14,
        name: "Designer Floor Lamp",
        category: "home",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Modern floor lamp with adjustable brightness.",
        rating: 4.5,
        stock: 19,
        badge: "NEW"
    },
    {
        id: 15,
        name: "Air Purifier",
        category: "home",
        price: 349.99,
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "HEPA filter with smart air quality monitoring.",
        rating: 4.7,
        stock: 16,
        badge: "HEALTH"
    },
    // Additional products for variety
    {
        id: 16,
        name: "Gaming Laptop",
        category: "electronics",
        price: 1799.99,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "RTX 4070, 32GB RAM, 1TB SSD, 240Hz display.",
        rating: 4.8,
        stock: 9,
        badge: "GAMING"
    },
    {
        id: 17,
        name: "Wireless Earbuds",
        category: "electronics",
        price: 199.99,
        oldPrice: 249.99,
        image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "True wireless with active noise cancellation.",
        rating: 4.6,
        stock: 35,
        badge: "SALE"
    },
    {
        id: 18,
        name: "Smart Fitness Watch",
        category: "electronics",
        price: 329.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Health monitoring with GPS and sport modes.",
        rating: 4.7,
        stock: 21,
        badge: "FITNESS"
    }
];

// DOM Elements
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const hamburger = document.getElementById('hamburger');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const checkoutBtn = document.getElementById('checkoutBtn');
const productModal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');
const modalProductDetails = document.getElementById('modalProductDetails');

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderProducts();
    setupEventListeners();
    updateWishlistCount();
});

// Setup Event Listeners
function setupEventListeners() {
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
        renderCartItems();
    });

    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', () => {
        closeCartSidebar();
        mobileMenu.classList.remove('active');
        productModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
    });

    checkoutBtn.addEventListener('click', () => {
        window.location.href = 'checkout.html';
    });

    closeModal.addEventListener('click', () => {
        productModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');
    
    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });

    // Category click handlers
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterProductsByCategory(category);
        });
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        alert(`Thank you for subscribing with email: ${email}`);
        newsletterForm.reset();
    });
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Product Rendering
function renderProducts() {
    renderProductSection('featuredProducts', products.slice(0, 8));
    renderProductSection('electronicsProducts', products.filter(p => p.category === 'electronics'));
    renderProductSection('fashionProducts', products.filter(p => p.category === 'fashion'));
    renderProductSection('homeProducts', products.filter(p => p.category === 'home'));
}

function renderProductSection(sectionId, productsToRender) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    section.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-id="${product.id}">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-details">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist(${product.id})">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add click event for product quick view
    section.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.product-actions')) {
                const productId = parseInt(card.dataset.id);
                showProductModal(productId);
            }
        });
    });
}

// Product Modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalProductDetails.innerHTML = `
        <div class="modal-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-product-info">
            <div class="product-category">${product.category.toUpperCase()}</div>
            <h2>${product.name}</h2>
            <div class="product-price">
                $${product.price.toFixed(2)}
                ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <div class="product-rating">
                ${generateStarRating(product.rating)}
                <span>(${product.rating}/5)</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-stock">
                ${product.stock > 10 ? 
                    '<span class="in-stock"><i class="fas fa-check-circle"></i> In Stock</span>' :
                    `<span class="low-stock"><i class="fas fa-exclamation-circle"></i> Only ${product.stock} left</span>`
                }
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="addToCart(${product.id}); closeModalAndOverlay();">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn-wishlist" onclick="toggleWishlist(${product.id})">
                    <i class="far fa-heart"></i> Add to Wishlist
                </button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
    overlay.classList.add('active');
}

function closeModalAndOverlay() {
    productModal.classList.remove('active');
    overlay.classList.remove('active');
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            alert(`Only ${product.stock} items available in stock`);
            return;
        }
    } else {
        if (product.stock > 0) {
            cart.push({
                ...product,
                quantity: 1
            });
        } else {
            alert('This product is out of stock');
            return;
        }
    }

    updateCartCount();
    saveCart();
    
    if (cartSidebar.classList.contains('active')) {
        renderCartItems();
    }
    
    // Show confirmation
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCart();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        alert(`Only ${product.stock} items available in stock`);
        return;
    }
    
    item.quantity = newQuantity;
    updateCartCount();
    saveCart();
    renderCartItems();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '$0.00';
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Wishlist Functions
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index === -1) {
        wishlist.push(productId);
        showNotification('Added to wishlist!');
    } else {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    }
    
    updateWishlistCount();
    saveWishlist();
}

function updateWishlistCount() {
    const wishlistBtn = document.getElementById('wishlist-btn');
    const wishlistCount = wishlistBtn.querySelector('.count');
    wishlistCount.textContent = wishlist.length;
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Utility Functions
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--border-radius);
        box-shadow: var(--box-shadow);
        z-index: 1400;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function performSearch(query) {
    if (!query.trim()) return;
    
    const results = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length > 0) {
        renderProductSection('featuredProducts', results);
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    } else {
        alert('No products found matching your search.');
    }
}

function filterProductsByCategory(category) {
    const filteredProducts = products.filter(p => p.category === category);
    renderProductSection('featuredProducts', filteredProducts);
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);