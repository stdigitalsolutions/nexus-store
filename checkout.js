// Checkout functionality
document.addEventListener('DOMContentLoaded', () => {
    loadCheckoutItems();
    setupCheckoutEventListeners();
    updateOrderSummary();
});

// Load cart items into checkout
function loadCheckoutItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutItems = document.getElementById('checkoutItems');
    
    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <a href="index.html" class="btn-primary">Continue Shopping</a>
            </div>
        `;
        return;
    }
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="order-item-details">
                <h4 class="order-item-title">${item.name}</h4>
                <div class="order-item-price">$${item.price.toFixed(2)}</div>
                <div class="order-item-quantity">Quantity: ${item.quantity}</div>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupCheckoutEventListeners() {
    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', () => {
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('active');
            });
            method.classList.add('active');
            
            // Show corresponding payment details
            const paymentMethod = method.dataset.method;
            document.querySelectorAll('.payment-details').forEach(details => {
                details.style.display = 'none';
            });
            document.getElementById(`${paymentMethod}Details`).style.display = 'block';
        });
    });
    
    // Promo code application
    document.getElementById('applyPromo').addEventListener('click', applyPromoCode);
    
    // Promo tag suggestions
    document.querySelectorAll('.promo-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            document.getElementById('promoCode').value = tag.dataset.code;
            applyPromoCode();
        });
    });
    
    // Form submission
    document.getElementById('paymentForm').addEventListener('submit', handleOrderSubmission);
    
    // Print receipt
    document.getElementById('printReceipt').addEventListener('click', () => {
        window.print();
    });
    
    // Card number formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    
    // Expiry date formatting
    document.getElementById('expiry').addEventListener('input', formatExpiryDate);
    
    // CVC formatting
    document.getElementById('cvc').addEventListener('input', formatCVC);
}

// Update order summary
function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08; // 8% tax
    const discount = getDiscountAmount();
    const grandTotal = subtotal + shipping + tax - discount;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('discount').textContent = discount > 0 ? `-$${discount.toFixed(2)}` : `$${discount.toFixed(2)}`;
    document.getElementById('grandTotal').textContent = `$${grandTotal.toFixed(2)}`;
}

// Apply promo code
function applyPromoCode() {
    const code = document.getElementById('promoCode').value.trim().toUpperCase();
    const discountCodes = {
        'WELCOME10': { type: 'percentage', value: 10 },
        'FREESHIP': { type: 'freeship', value: 5.99 },
        'SAVE20': { type: 'fixed', value: 20 }
    };
    
    if (discountCodes[code]) {
        const discount = discountCodes[code];
        localStorage.setItem('appliedDiscount', JSON.stringify(discount));
        localStorage.setItem('appliedCode', code);
        
        showNotification(`Promo code "${code}" applied successfully!`);
        updateOrderSummary();
        
        // Disable input
        document.getElementById('promoCode').disabled = true;
        document.getElementById('applyPromo').disabled = true;
    } else {
        showNotification('Invalid promo code. Please try again.', 'error');
    }
}

// Get discount amount
function getDiscountAmount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = JSON.parse(localStorage.getItem('appliedDiscount'));
    
    if (!discount) return 0;
    
    switch (discount.type) {
        case 'percentage':
            return subtotal * (discount.value / 100);
        case 'fixed':
            return Math.min(discount.value, subtotal);
        case 'freeship':
            return subtotal > 50 ? 0 : 5.99;
        default:
            return 0;
    }
}

// Format card number
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formatted = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += ' ';
        }
        formatted += value[i];
    }
    
    e.target.value = formatted.substring(0, 19);
    
    // Update card icon
    const firstDigit = value[0];
    const icon = e.target.parentElement.querySelector('i');
    
    if (firstDigit === '4') {
        icon.className = 'fab fa-cc-visa';
        icon.style.color = '#1a1f71';
    } else if (firstDigit === '5') {
        icon.className = 'fab fa-cc-mastercard';
        icon.style.color = '#eb001b';
    } else if (firstDigit === '3') {
        icon.className = 'fab fa-cc-amex';
        icon.style.color = '#2e77bc';
    } else {
        icon.className = 'fas fa-credit-card';
        icon.style.color = '#6c757d';
    }
}

// Format expiry date
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    e.target.value = value.substring(0, 5);
}

// Format CVC
function formatCVC(e) {
    e.target.value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '').substring(0, 4);
}

// Handle order submission
async function handleOrderSubmission(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show processing modal
    document.getElementById('processingModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    
    // Simulate payment processing
    try {
        await simulatePaymentProcessing();
        
        // Generate order details
        const orderNumber = generateOrderNumber();
        const orderDetails = getOrderDetails();
        
        // Save order to localStorage (simulating database)
        saveOrder(orderNumber, orderDetails);
        
        // Clear cart
        localStorage.removeItem('cart');
        localStorage.removeItem('appliedDiscount');
        localStorage.removeItem('appliedCode');
        
        // Show success modal
        setTimeout(() => {
            document.getElementById('processingModal').classList.remove('active');
            showSuccessModal(orderNumber, orderDetails);
        }, 3000);
        
    } catch (error) {
        document.getElementById('processingModal').classList.remove('active');
        showNotification('Payment failed. Please try again.', 'error');
    }
}

// Validate form
function validateForm() {
    const form = document.getElementById('paymentForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return false;
    }
    
    // Additional validation for card details if card payment is selected
    const activeMethod = document.querySelector('.payment-method.active').dataset.method;
    
    if (activeMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s+/g, '');
        const expiry = document.getElementById('expiry').value;
        const cvc = document.getElementById('cvc').value;
        
        if (!luhnCheck(cardNumber)) {
            showNotification('Invalid card number. Please check and try again.', 'error');
            return false;
        }
        
        if (!validateExpiry(expiry)) {
            showNotification('Invalid expiry date. Please check and try again.', 'error');
            return false;
        }
        
        if (cvc.length < 3) {
            showNotification('Invalid CVC. Please check and try again.', 'error');
            return false;
        }
    }
    
    return true;
}

// Luhn algorithm for card validation
function luhnCheck(cardNumber) {
    if (!cardNumber || cardNumber.length < 13) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i));
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Validate expiry date
function validateExpiry(expiry) {
    if (!expiry || !expiry.includes('/')) return false;
    
    const [month, year] = expiry.split('/').map(num => parseInt(num));
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    
    if (month < 1 || month > 12) return false;
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    
    return true;
}

// Simulate payment processing
function simulatePaymentProcessing() {
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // Simulate 90% success rate
            if (Math.random() < 0.9) {
                resolve();
            } else {
                reject(new Error('Payment declined'));
            }
        }, 2000);
    });
}

// Generate order number
function generateOrderNumber() {
    return 'NM-' + Math.floor(100000 + Math.random() * 900000);
}

// Get order details from form
function getOrderDetails() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const discount = getDiscountAmount();
    const grandTotal = subtotal + shipping + tax - discount;
    
    return {
        orderDate: new Date().toISOString(),
        items: cart,
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        discount: discount,
        total: grandTotal,
        customer: {
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            name: `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zip: document.getElementById('zip').value
        },
        payment: {
            method: document.querySelector('.payment-method.active').dataset.method,
            lastFour: document.getElementById('cardNumber')?.value.slice(-4) || '****'
        },
        notes: document.getElementById('orderNotes').value
    };
}

// Save order to localStorage
function saveOrder(orderNumber, orderDetails) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({ orderNumber, ...orderDetails });
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Show success modal
function showSuccessModal(orderNumber, orderDetails) {
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('shippingAddress').textContent = 
        `${orderDetails.customer.address}, ${orderDetails.customer.city}, ${orderDetails.customer.state} ${orderDetails.customer.zip}`;
    document.getElementById('paymentMethod').textContent = 
        `${orderDetails.payment.method.toUpperCase()} ending in ${orderDetails.payment.lastFour}`;
    
    document.getElementById('successModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? 'var(--danger)' : 'var(--primary)'};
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

// Add CSS for notifications if not already present
if (!document.querySelector('#checkoutNotifications')) {
    const style = document.createElement('style');
    style.id = 'checkoutNotifications';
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
    `;
    document.head.appendChild(style);
}