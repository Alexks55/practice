const form = document.querySelector('.block-6-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const input = document.querySelector('.block-6-input');
    const email = input.value;
    
    if (email) {
        alert(`Submitted email: ${email}`);
        input.value = '';
    }
});
