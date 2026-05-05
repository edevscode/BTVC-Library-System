/* Carousel Component Module */
import { $$ } from '../core/utils.js';

export class CarouselComponent {
    constructor() {
        this.slides = $$('.hero-slide');
        this.dots = $$('.carousel-dot');
        this.currentSlide = 0;
        this.slideInterval = null;
        
        if (this.slides.length > 0) {
            this.init();
        }
    }
    
    init() {
        this.setupDotNavigation();
        this.startCarousel();
        this.setupAutoPause();
    }
    
    showSlide(index) {
        // Remove active class from all slides and dots
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current slide and dot
        this.slides[index].classList.add('active');
        this.dots[index].classList.add('active');
        this.currentSlide = index;
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(next);
    }
    
    startCarousel() {
        this.slideInterval = setInterval(() => this.nextSlide(), 5000);
    }
    
    stopCarousel() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
    
    setupDotNavigation() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.stopCarousel();
                this.showSlide(index);
                this.startCarousel();
            });
        });
    }
    
    setupAutoPause() {
        // Pause on hover
        const heroSection = $('.hero');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => this.stopCarousel());
            heroSection.addEventListener('mouseleave', () => this.startCarousel());
        }
        
        // Pause when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stopCarousel();
            } else {
                this.startCarousel();
            }
        });
    }
    
    // Public methods
    goToSlide(index) {
        if (index >= 0 && index < this.slides.length) {
            this.stopCarousel();
            this.showSlide(index);
            this.startCarousel();
        }
    }
    
    getCurrentSlide() {
        return this.currentSlide;
    }
    
    destroy() {
        this.stopCarousel();
        // Remove event listeners if needed
    }
}

export default CarouselComponent;
