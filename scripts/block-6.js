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

    if (!errorMessage) {
        console.error('Error message element not found');
    }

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
        if (checkbox) checkbox.checked = false;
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
        
        console.log('Name:', name, 'Length:', name.length);
        console.log('Phone:', phone);
        console.log('Email:', email);
        console.log('Checkbox:', checkbox ? checkbox.checked : 'not found');
        
        if (!name) {
            isValid = false;
            message = 'Введите имя';
        } else if (name.length > 14) {
            isValid = false;
            message = 'Максимум 14 символов в имени';
        }
        
        if (!phone) {
            isValid = false;
            message = 'Введите телефон';
        }
        
        if (!email) {
            isValid = false;
            message = 'Введите email';
        }
        
        if (checkbox && !checkbox.checked) {
            isValid = false;
            message = 'Подтвердите политику конфидициальности';
        }
        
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
        
        console.log('isValid:', isValid, 'message:', message);
        return { isValid, message };
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            console.log('Form submit event triggered');
            e.preventDefault();
            e.stopPropagation();
            console.log('Form submitted!');
            
            if (!modalOverlay) {
                console.error('Modal overlay not found');
                return;
            }
            
            const { isValid, message } = validateForm();
            
            if (isValid) {
                if (nameInput) nameInput.value = '';
                if (phoneInput) phoneInput.value = '';
                if (emailInput) emailInput.value = '';
                if (checkbox) checkbox.checked = false;
                actionButtons.forEach(btn => btn.classList.remove('active'));
                closeModal();
            } else {
                if (errorMessage) {
                    errorMessage.textContent = message;
                    errorMessage.classList.add('visible');
                    console.log('Error message:', message);
                }
                
                setTimeout(() => {
                    if (errorMessage) {
                        errorMessage.classList.remove('visible');
                        errorMessage.textContent = '';
                    }
                }, 5000);
            }
        });
    }
    
    const sendButton = document.querySelector('.block-6-button[type="submit"]');
    if (sendButton) {
        sendButton.addEventListener('click', (e) => {
            console.log('Send button clicked');
        });
    }

    contactButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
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
});
