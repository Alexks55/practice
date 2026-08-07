document.addEventListener('DOMContentLoaded', function () {
    var burgerMenu = document.getElementById('burger-menu');
    var mainNav = document.getElementById('main-nav');

    if (burgerMenu && mainNav) {
        var navList = mainNav.querySelector('ul');

        burgerMenu.addEventListener('click', function () {
            var isOpen = burgerMenu.classList.toggle('active');
            if (navList) navList.classList.toggle('active');
            document.body.style.overflow = isOpen ? 'hidden' : '';
            burgerMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        if (navList) {
            var navLinks = navList.querySelectorAll('a');
            navLinks.forEach(function (link) {
                link.addEventListener('click', function (e) {
                    if (this.hash && this.hash !== '#') {
                        e.preventDefault();
                        var target = document.querySelector(this.hash);
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                    burgerMenu.classList.remove('active');
                    navList.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }
    }
});
