document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = document.querySelector('.reviews-slider');
    const reviewCards = Array.from(document.querySelectorAll('.review-card'));
    const dots = document.querySelectorAll('.review-dot');
    
    let currentIndex = 0;
    const cardsPerSlide = 2;
    const slideWidth = 558 + 30;
    const containerWidth = 1188;
    
    function updateSlider() {
        const startIdx = currentIndex * cardsPerSlide;
        const endIdx = startIdx + cardsPerSlide;
        
        reviewCards.forEach((card, index) => {
            card.style.display = 'block';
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

    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let initialOffset = 0;

    reviewsSlider.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        initialOffset = parseInt(reviewsSlider.style.transform.replace('translateX(', '').replace('px)', '') || 0);
        reviewsSlider.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        currentX = e.clientX;
        const diff = currentX - startX;
        const newOffset = initialOffset + diff;
        reviewsSlider.style.transform = `translateX(${newOffset}px)`;
        startX = currentX;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        reviewsSlider.style.cursor = 'grab';
        
        const currentTransform = reviewsSlider.style.transform || 'translateX(0px)';
        const currentOffset = parseInt(currentTransform.match(/-?\d+/)?.[0] || 0);
        
        const currentSlideIndex = Math.abs(currentOffset) / slideWidth;
        const roundedIndex = Math.round(currentSlideIndex);
        
        if (roundedIndex >= 0 && roundedIndex < getSlideCount()) {
            currentIndex = roundedIndex;
            updateSlider();
        } else if (currentOffset < 0) {
            currentIndex = getSlideCount() - 1;
            updateSlider();
        } else {
            currentIndex = 0;
            updateSlider();
        }
    });

    reviewsSlider.style.cursor = 'grab';
    updateSlider();
});
