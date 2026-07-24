const form = document.querySelector('.block-6-form');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const contactButtons = document.querySelectorAll('.contact-btn, .leave-request-btn, .product-card-button');
const phoneInput = document.querySelector('.modal-overlay input[type="tel"]');
const actionButtons = document.querySelectorAll('.modal-action-button');

function openModal() {
    modalOverlay.classList.add('active');
    if (phoneInput) {
        phoneInput.value = '';
    }
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = document.querySelectorAll('.block-6-form .block-6-input');
    let hasValidData = false;
    
    inputs.forEach(input => {
        if (input.value.trim()) {
            hasValidData = true;
        }
    });
    
    if (hasValidData) {
        alert('Form submitted successfully!');
        inputs.forEach(input => input.value = '');
        actionButtons.forEach(btn => btn.classList.remove('active'));
        closeModal();
    }
});

contactButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
});

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        actionButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 1) {
            value = value.substring(1);
        }
        let formatted = '+7 (';
        if (value.length > 0) {
            formatted += value.substring(0, 3);
        }
        if (value.length > 3) {
            formatted += ') ' + value.substring(3, 6);
        }
        if (value.length > 6) {
            formatted += '-' + value.substring(6, 8);
        }
        if (value.length > 8) {
            formatted += '-' + value.substring(8, 10);
        }
        e.target.value = formatted;
        e.target.dataset.rawValue = e.target.value.replace(/\D/g, '');
    });
}
