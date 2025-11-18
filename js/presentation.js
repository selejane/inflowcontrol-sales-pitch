// InflowControl Sales Pitch Presentation - JavaScript

class Presentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 12;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateSlide();
    }

    setupEventListeners() {
        // Button listeners
        document.getElementById('prev-btn').addEventListener('click', () => this.previousSlide());
        document.getElementById('next-btn').addEventListener('click', () => this.nextSlide());

        // Keyboard listeners
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
            if (e.key === ' ') {
                e.preventDefault();
                this.nextSlide();
            }
        });

        // Touch listeners for mobile
        let touchStartX = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });

        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            if (touchStartX - touchEndX > 50) this.nextSlide();
            if (touchEndX - touchStartX > 50) this.previousSlide();
        });
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlide();
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlide();
        }
    }

    updateSlide() {
        // Hide all slides
        const slides = document.querySelectorAll('.slide');
        slides.forEach(slide => slide.classList.remove('active'));

        // Show current slide
        const currentSlideElement = document.querySelector(`.slide-${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
        }

        // Update counter
        document.getElementById('current-slide').textContent = this.currentSlide;

        // Update button states
        document.getElementById('prev-btn').disabled = this.currentSlide === 1;
        document.getElementById('next-btn').disabled = this.currentSlide === this.totalSlides;

        // Log for debugging
        console.log(`Slide ${this.currentSlide} of ${this.totalSlides}`);
    }

    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlide();
        }
    }
}

// Initialize presentation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.presentation = new Presentation();
    
    // Add keyboard hint to console
    console.log('InflowControl Sales Pitch Presentation');
    console.log('Controls:');
    console.log('  → Arrow Keys or Space to navigate');
    console.log('  → Click Previous/Next buttons');
    console.log('  → Swipe on touch devices');
    console.log('  → Use presentation.goToSlide(n) to jump to a specific slide');
});
