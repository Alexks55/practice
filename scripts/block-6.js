document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.block-6-form');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const contactButtons = document.querySelectorAll('.contact-btn, .leave-request-btn, .product-card-button');
    const phoneInput = document.querySelector('.modal-overlay input[type="tel"]');
    const actionButtons = document.querySelectorAll('.modal-action-button');
    const nameInput = document.querySelector('.modal-overlay input[type="text"]');
    const emailInput = document.querySelector('.modal-overlay input[type="email"]');
    const checkbox = document.querySelector('.modal-checkbox');
    const errorMessage = document.getElementById('error-message');

    function openModal() {
        modalOverlay.classList.add('active');
        if (phoneInput) phoneInput.value = '';
        if (nameInput) nameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (checkbox) checkbox.checked = false;
        actionButtons.forEach(btn => btn.classList.remove('active'));
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
    }

    function showErrorMessage(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.classList.add('visible');
            setTimeout(() => {
                errorMessage.classList.remove('visible');
                errorMessage.textContent = '';
            }, 5000);
        }
    }

    function validateForm() {
        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
        const email = emailInput ? emailInput.value.trim() : '';
        
        if (!name) return 'Введите имя';
        if (name.length > 14) return 'Максимум 14 символов в имени';
        if (!phone) return 'Введите телефон';
        if (!email) return 'Введите email';
        if (checkbox && !checkbox.checked) return 'Подтвердите политику конфидициальности';
        
        let actionSelected = false;
        actionButtons.forEach(btn => {
            if (btn.classList.contains('active')) actionSelected = true;
        });
        if (!actionSelected) return 'Выберите один из вариантов: Buy, Rent или Sell';
        
        return null;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Submit event!');
        return false;
        
        const error = validateForm();
        
        if (error) {
            showErrorMessage(error);
        } else {
            if (nameInput) nameInput.value = '';
            if (phoneInput) phoneInput.value = '';
            if (emailInput) emailInput.value = '';
            if (checkbox) checkbox.checked = false;
            actionButtons.forEach(btn => btn.classList.remove('active'));
            closeModal();
        }
    });

    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    modalClose.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            actionButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 1) value = value.substring(1);
            let formatted = '+7 (';
            if (value.length > 0) formatted += value.substring(0, 3);
            if (value.length > 3) formatted += ') ' + value.substring(3, 6);
            if (value.length > 6) formatted += '-' + value.substring(6, 8);
            if (value.length > 8) formatted += '-' + value.substring(8, 10);
            e.target.value = formatted;
        });
    }
});
