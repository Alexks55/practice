document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = document.querySelector('.reviews-slider');
    const dots = document.querySelectorAll('.review-dot');
    
    let currentIndex = 0;
    const cardsPerSlide = 2;
    const slideWidth = 558 + 30;
    const slideStep = slideWidth * cardsPerSlide;
    
    function updateSlider() {
        const offset = -currentIndex * slideStep;
        reviewsSlider.style.transition = 'transform 0.5s ease';
        reviewsSlider.style.transform = `translateX(${offset}px)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function getSlideCount() {
        return Math.ceil(8 / cardsPerSlide);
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
    
    updateSlider();
});
