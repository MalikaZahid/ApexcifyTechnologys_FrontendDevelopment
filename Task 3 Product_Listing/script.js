const products = [
    { id: 1, name: "Wireless Noise-Cancelling Headphones", price: 299.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
    { id: 2, name: "Minimalist Mechanical Keyboard", price: 129.50, category: "electronics", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80" },
    { id: 3, name: "Classic Cotton T-Shirt", price: 24.99, category: "clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80" },
    { id: 4, name: "Denim Jacket", price: 89.00, category: "clothing", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&q=80" },
    { id: 5, name: "Leather Messenger Bag", price: 145.00, category: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" },
    { id: 6, name: "Smart Fitness Watch", price: 199.00, category: "electronics", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80" },
    { id: 7, name: "Polarized Sunglasses", price: 55.00, category: "accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80" },
    { id: 8, name: "Premium Running Shoes", price: 130.00, category: "clothing", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" }
];

const productsGrid = document.getElementById('products-grid');
const cartCount = document.querySelector('.cart-count');
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your bag is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const cartItemEl = document.createElement('div');
            cartItemEl.classList.add('cart-item');
            cartItemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <button class="remove-item-btn" data-index="${index}"><i class="fas fa-trash-alt"></i></button>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });

        const removeBtns = document.querySelectorAll('.remove-item-btn');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.dataset.index);
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
            });
        });
    }
    
    cartTotalPrice.textContent = '$' + total.toFixed(2);
}

cartIcon.addEventListener('click', () => {
    cartModal.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('open');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('open');
    }
});

const checkoutBtn = document.querySelector('.checkout-btn');
checkoutBtn.addEventListener('click', () => {
    if(cart.length > 0) {
        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = 'checkout.html';
    } else {
        alert("Your bag is empty!");
    }
});

function displayProducts(items) {
    productsGrid.innerHTML = '';
    
    items.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn">Add to Bag</button>
            </div>
        `;
        
        const addToCartBtn = productCard.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', () => {
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            
            addToCartBtn.textContent = 'Added!';
            addToCartBtn.style.backgroundColor = 'var(--primary)';
            addToCartBtn.style.color = 'var(--white)';
            
            setTimeout(() => {
                addToCartBtn.textContent = 'Add to Bag';
                addToCartBtn.style.backgroundColor = '';
                addToCartBtn.style.color = '';
            }, 1000);
        });
        
        productsGrid.appendChild(productCard);
    });
}

if (productsGrid) {
    const pageType = document.body.dataset.page;
    if (pageType === 'home') {
        const topProducts = products.slice(0, 4);
        displayProducts(topProducts);
    } else if (pageType) {
        const filteredProducts = products.filter(product => product.category === pageType);
        displayProducts(filteredProducts);
    }
}

updateCartUI();

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Sending...';
        const formData = new FormData(contactForm);
        formData.append("access_key", "902080bc-ef15-4b79-96f7-a162413741df");
        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        }).then(async (response) => {
            if (response.status == 200) {
                btn.innerHTML = 'Sent Successfully!';
                btn.style.backgroundColor = '#10b981';
            } else {
                btn.innerHTML = 'Error!';
                btn.style.backgroundColor = '#ef4444';
            }
        }).catch((error) => {
            btn.innerHTML = 'Error Sending!';
            btn.style.backgroundColor = '#ef4444';
        }).finally(() => {
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                contactForm.reset();
            }, 4000);
        });
    });
}
