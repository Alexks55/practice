const form = document.querySelector('.block-6-form');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const contactButtons = document.querySelectorAll('.contact-btn, .leave-request-btn, .product-card-button');

function openModal() {
    modalOverlay.classList.add('active');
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
