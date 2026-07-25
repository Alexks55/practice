const form = document.querySelector('.block-6-form');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const contactButtons = document.querySelectorAll('.contact-btn, .leave-request-btn, .product-card-button');
const phoneInput = document.querySelector('.modal-overlay input[type="tel"]');
const actionButtons = document.querySelectorAll('.modal-action-button');
const nameInput = document.querySelector('.modal-overlay input[type="text"]');
const emailInput = document.querySelector('.modal-overlay input[type="email"]');
const checkbox = document.querySelector('.modal-checkbox');

function openModal() {
    modalOverlay.classList.add('active');
    if (phoneInput) {
        phoneInput.value = '';
    }
    if (nameInput) {
        nameInput.value = '';
    }
    if (emailInput) {
        emailInput.value = '';
    }
    checkbox.checked = false;
    actionButtons.forEach(btn => btn.classList.remove('active'));
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

function validateForm() {
    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
    const email = emailInput ? emailInput.value.trim() : '';
    
    let isValid = true;
    let message = '';
    
    if (!name) {
        isValid = false;
        message = 'Введите имя';
    } else if (name.length > 14) {
        isValid = false;
        message = 'Максимум 14 символов в имени';
    } else if (!phone) {
        isValid = false;
        message = 'Введите телефон';
    } else if (!email) {
        isValid = false;
        message = 'Введите email';
    } else if (!checkbox.checked) {
        isValid = false;
        message = 'Подтвердите политику конфидициальности';
    } else {
        let actionSelected = false;
        actionButtons.forEach(btn => {
            if (btn.classList.contains('active')) {
                actionSelected = true;
            }
        });
        if (!actionSelected) {
            isValid = false;
            message = 'Выберите один из вариантов: Buy, Rent или Sell';
        }
    }
    
    return { isValid, message };
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const { isValid, message } = validateForm();
    
    if (isValid) {
        alert('Форма отправлена успешно!');
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (emailInput) emailInput.value = '';
        checkbox.checked = false;
        actionButtons.forEach(btn => btn.classList.remove('active'));
        closeModal();
    } else {
        alert(message);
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
