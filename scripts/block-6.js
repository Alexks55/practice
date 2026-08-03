document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burger-menu');
    const mainNav = document.getElementById('main-nav');
    const navLinks = mainNav ? mainNav.querySelectorAll('a') : [];
    
    if (burgerMenu && mainNav) {
        burgerMenu.addEventListener('click', function() {
            burgerMenu.classList.toggle('active');
            mainNav.querySelector('ul').classList.toggle('active');
            document.body.style.overflow = burgerMenu.classList.contains('active') ? 'hidden' : '';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.hash && this.hash !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(this.hash);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
                burgerMenu.classList.remove('active');
                mainNav.querySelector('ul').classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    const form = document.querySelector('#modal-overlay .block-6-form');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const contactButtons = document.querySelectorAll('.contact-btn, .leave-request-btn, .product-card-button');
    const phoneInput = document.querySelector('.modal-overlay input[type="tel"]');
    const actionButtons = document.querySelectorAll('.modal-action-button');
    const nameInput = document.querySelector('.modal-overlay input[type="text"]');
    const emailInput = document.querySelector('.modal-overlay input[type="email"]');
    const checkbox = document.querySelector('.modal-checkbox');
    const nameError = document.querySelector('.name-error');
    const phoneError = document.querySelector('.phone-error');
    const emailError = document.querySelector('.email-error');
    const successModalOverlay = document.getElementById('success-modal-overlay');
    const successModalClose = document.querySelector('.success-modal-close');
    const subscribeForm = document.querySelector('.block-6-content .block-6-form');
    const subscribeInput = document.querySelector('.block-6-content .block-6-input');

    function openModal() {
        modalOverlay.classList.add('active');
        successModalOverlay.classList.remove('active');
        if (phoneInput) phoneInput.value = '';
        if (nameInput) nameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (checkbox) checkbox.checked = false;
        actionButtons.forEach(btn => btn.classList.remove('active'));
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
    }

    function showError(element, message) {
        if (element) {
            element.textContent = message;
            element.classList.add('visible');
        }
    }

    function clearError(element) {
        if (element) {
            element.classList.remove('visible');
            element.textContent = '';
        }
    }

    function validateForm() {
        let error = null;
        
        if (nameInput) {
            clearError(nameError);
            nameInput.classList.remove('error');
            if (!nameInput.value.trim()) {
                nameInput.classList.add('error');
                showError(nameError, 'Введите имя');
                error = 'Введите имя';
            } else if (nameInput.value.trim().length > 64) {
                nameInput.classList.add('error');
                showError(nameError, 'Максимум 64 символа');
                error = 'Максимум 64 символа';
            }
        }
        
        if (phoneInput) {
            clearError(phoneError);
            phoneInput.classList.remove('error');
            const digits = phoneInput.value.replace(/\D/g, '');
            if (digits.length < 11) {
                phoneInput.classList.add('error');
                showError(phoneError, 'Введите полный номер телефона');
                if (!error) error = 'Введите полный номер телефона';
            }
        }
        
        if (emailInput) {
            clearError(emailError);
            emailInput.classList.remove('error');
            if (!emailInput.value.trim()) {
                emailInput.classList.add('error');
                showError(emailError, 'Введите email');
                if (!error) error = 'Введите email';
            }
        }
        
        if (checkbox && !checkbox.checked && !error) {
            showError(nameError, 'Подтвердите политику конфиденциальности');
            error = 'Подтвердите политику конфиденциальности';
        }
        
        if (!error) {
            let actionSelected = false;
            actionButtons.forEach(btn => {
                if (btn.classList.contains('active')) actionSelected = true;
            });
            if (!actionSelected) {
                showError(nameError, 'Выберите один из вариантов: Купить, Снять или Продать');
                error = 'Выберите один из вариантов: Купить, Снять или Продать';
            }
        }
        
        if (error) {
        } else {
            modalOverlay.classList.remove('active');
            successModalOverlay.classList.add('active');
        }
        
        return error;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const error = validateForm();
        
        if (error) {
        } else {
            modalOverlay.classList.remove('active');
            successModalOverlay.classList.add('active');
        }
    });

    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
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
        if (e.key === 'Escape' && successModalOverlay && successModalOverlay.classList.contains('active')) {
            successModalOverlay.classList.remove('active');
        }
    });

    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            actionButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (subscribeInput && subscribeInput.value.trim()) {
                successModalOverlay.classList.add('active');
                subscribeInput.value = '';
            }
        });
    }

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

    if (successModalClose) {
        successModalClose.addEventListener('click', function() {
            successModalOverlay.classList.remove('active');
        });
    }

    if (successModalOverlay) {
        successModalOverlay.addEventListener('click', function(e) {
            if (e.target === successModalOverlay) {
                successModalOverlay.classList.remove('active');
            }
        });
    }
});
