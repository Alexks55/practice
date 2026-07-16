document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = document.querySelector('.reviews-slider');
    const reviewCards = Array.from(document.querySelectorAll('.review-card'));
    const dots = document.querySelectorAll('.review-dot');
    
    let currentIndex = 0;
    const cardsPerSlide = 2;
    const slideWidth = 558 + 30;
    const slideStep = slideWidth * cardsPerSlide;
    
    function updateSlider() {
        const offset = -currentIndex * slideStep;
        reviewsSlider.style.transform = `translateX(${offset}px)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function getSlideCount() {
        return Math.ceil(reviewCards.length / cardsPerSlide);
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
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let initialOffset = 0;

    const onStart = (e) => {
        isDragging = true;
        startX = e.clientX || e.touches[0].clientX;
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        initialOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        reviewsSlider.style.cursor = 'grabbing';
    };

    const onMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        currentX = e.clientX || e.touches[0].clientX;
        const diff = currentX - startX;
        reviewsSlider.style.transform = `translateX(${initialOffset + diff}px)`;
        startX = currentX;
    };

    const onEnd = (e) => {
        if (!isDragging) return;
        isDragging = false;
        reviewsSlider.style.cursor = 'grab';
        
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        
        const threshold = slideStep / 2;
        
        if (currentOffset < initialOffset - threshold) {
            nextSlide();
        } else if (currentOffset > initialOffset + threshold) {
            prevSlide();
        } else {
            updateSlider();
        }
    };

    reviewsSlider.addEventListener('mousedown', onStart);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onEnd);
    
    reviewsSlider.addEventListener('touchstart', onStart);
    document.addEventListener('touchmove', onMove);
    document.addEventListener('touchend', onEnd);

    reviewsSlider.style.cursor = 'grab';
    updateSlider();
});
