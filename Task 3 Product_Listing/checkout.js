const summaryItemsContainer = document.getElementById('summary-items');
const summaryTotalPrice = document.getElementById('summary-total-price');
const checkoutForm = document.getElementById('checkout-form');

const cart = JSON.parse(localStorage.getItem('cart')) || [];

if (cart.length === 0) {
    window.location.href = 'index.html';
}

function renderSummary() {
    summaryItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        const div = document.createElement('div');
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.alignItems = 'center';
        
        div.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <img src="${item.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
                <div>
                    <h4 style="font-size: 1rem; font-weight: 600; color: var(--text-dark);">${item.name}</h4>
                </div>
            </div>
            <span style="font-weight: 700; font-size: 1.1rem; color: var(--primary);">$${item.price.toFixed(2)}</span>
        `;
        summaryItemsContainer.appendChild(div);
    });

    summaryTotalPrice.textContent = '$' + total.toFixed(2);
}

renderSummary();

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (checkoutForm.checkValidity()) {
        const btn = document.querySelector('.place-order-btn');
        btn.innerHTML = 'Processing <i class="fas fa-spinner fa-spin"></i>';
        btn.style.opacity = '0.8';
        
        setTimeout(() => {
            localStorage.removeItem('cart');
            window.location.href = 'success.html';
        }, 1500);
    }
});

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
