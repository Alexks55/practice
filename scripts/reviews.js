document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = document.querySelector('.reviews-slider');
    const dots = document.querySelectorAll('.review-dot');
    
    let currentIndex = 0;
    
    function getCardsPerSlide() {
        return window.innerWidth <= 768 ? 1 : 2;
    }
    
    function getCardWidth() {
        if (window.innerWidth <= 768) return 300;
        if (window.innerWidth <= 1170) return 400;
        return 558;
    }
    
    function getMarginRight() {
        return 30;
    }
    
    const slideWidth = getCardWidth() + getMarginRight();
    const slideStep = slideWidth * getCardsPerSlide();
    
    function updateSlider() {
        const offset = -currentIndex * slideStep;
        reviewsSlider.style.transition = 'transform 0.5s ease';
        reviewsSlider.style.transform = `translateX(${offset}px)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function getSlideCount() {
        const totalCards = 8;
        return Math.ceil(totalCards / getCardsPerSlide());
    }

    function nextSlide() {
        if (currentIndex < getSlideCount() - 1) {
            currentIndex++;
            updateSlider();
        }
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });

    let startX = 0;
    let currentX = 0;
    let initialOffset = 0;
    let isDragging = false;

    reviewsSlider.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
        startX = e.clientX;
        const transform = reviewsSlider.style.transform || 'translateX(0px)';
        initialOffset = parseInt(transform.match(/-?\d+/)?.[0] || 0);
        reviewsSlider.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        currentX = e.clientX;
        reviewsSlider.style.transition = 'none';
        reviewsSlider.style.transform = `translateX(${initialOffset + (currentX - startX)}px)`;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        reviewsSlider.style.cursor = 'grab';
        
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        const threshold = slideStep / 2;
        
        if (currentOffset < initialOffset - threshold) nextSlide();
        else if (currentOffset > initialOffset + threshold) prevSlide();
        else updateSlider();
    });

    reviewsSlider.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        const transform = reviewsSlider.style.transform || 'translateX(0px)';
        initialOffset = parseInt(transform.match(/-?\d+/)?.[0] || 0);
        reviewsSlider.style.transition = 'none';
    }, { passive: true });

    reviewsSlider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        currentX = e.touches[0].clientX;
        reviewsSlider.style.transform = `translateX(${initialOffset + (currentX - startX)}px)`;
    }, { passive: false });

    reviewsSlider.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        const threshold = slideStep / 2;
        
        if (currentOffset < initialOffset - threshold) nextSlide();
        else if (currentOffset > initialOffset + threshold) prevSlide();
        else updateSlider();
    });
    
    window.addEventListener('resize', () => {
        const newCardsPerSlide = getCardsPerSlide();
        const newSlideStep = slideWidth * newCardsPerSlide;
        
        currentIndex = Math.min(currentIndex, getSlideCount() - 1);
        
        reviewsSlider.style.transition = 'none';
        const offset = -currentIndex * newSlideStep;
        reviewsSlider.style.transform = `translateX(${offset}px)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    });
    
    updateSlider();
});
