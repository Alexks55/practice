document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = document.querySelector('.reviews-slider');
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.review-dot');
    
    let currentIndex = 0;
    const cardsPerSlide = 2;
    const slideWidth = 558 + 30;
    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let originalDisplay = [];

    function updateSlider() {
        reviewCards.forEach((card, index) => {
            if (index >= currentIndex * cardsPerSlide && index < (currentIndex + 1) * cardsPerSlide) {
                card.classList.add('active');
                originalDisplay[index] = 'block';
            } else {
                card.classList.remove('active');
                originalDisplay[index] = card.style.display;
                card.style.display = 'none';
            }
        });
        
        const offset = -currentIndex * slideWidth;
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

    reviewsSlider.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        reviewsSlider.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        e.preventDefault();
        currentX = e.clientX;
        const diff = currentX - startX;
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        
        reviewsSlider.style.transform = `translateX(${currentOffset + diff}px)`;
        startX = currentX;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        reviewsSlider.style.cursor = 'grab';
        
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        
        const threshold = slideWidth / 2;
        
        if (currentOffset > threshold) {
            prevSlide();
        } else if (currentOffset < -threshold) {
            nextSlide();
        } else {
            updateSlider();
        }
    });

    reviewsSlider.style.cursor = 'grab';
    
    updateSlider();
});
