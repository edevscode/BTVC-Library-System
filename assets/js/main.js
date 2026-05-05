/* Main JavaScript Entry Point */
import { LibraryApp } from './core/app.js';
import { router } from './core/router.js';
import { animateCounter, createIntersectionObserver, $, $$ } from './core/utils.js';
import HeaderComponent from './components/header.js';
import CarouselComponent from './components/carousel.js';
import SearchComponent from './components/search.js';
import ModalsComponent from './components/modals.js';
import AuthService from './services/auth.js';
import I18nService from './services/i18n.js';

class Main {
    constructor() {
        this.app = null;
        this.header = null;
        this.carousel = null;
        this.search = null;
        this.modals = null;
        this.auth = null;
        this.i18n = null;
        
        this.init();
    }
    
    async init() {
        try {
            // Initialize services
            this.initializeServices();
            
            // Initialize components
            this.initializeComponents();
            
            // Setup global utilities
            this.setupGlobalUtilities();
            
            // Setup intersection observers
            this.setupIntersectionObservers();
            
            // Setup smooth scrolling
            this.setupSmoothScrolling();
            
            // Setup book card interactions
            this.setupBookCards();
            
            // Setup booking handlers
            this.setupBookingHandlers();
            
            console.log('Library application initialized successfully');
        } catch (error) {
            console.error('Failed to initialize application:', error);
        }
    }
    
    initializeServices() {
        // Initialize authentication service
        this.auth = new AuthService();
        
        // Initialize i18n service
        this.i18n = new I18nService();
        
        // Make services globally available
        window.app = this.auth;
        window.i18n = this.i18n;
    }
    
    initializeComponents() {
        // Initialize header component
        this.header = new HeaderComponent();
        
        // Initialize carousel component
        this.carousel = new CarouselComponent();
        
        // Initialize search component
        this.search = new SearchComponent();
        
        // Initialize modals component
        this.modals = new ModalsComponent();
    }
    
    setupGlobalUtilities() {
        // Make utility functions globally available
        window.showToast = this.showToast.bind(this);
        window.openModal = this.modals.openModal.bind(this.modals);
        window.closeModal = this.modals.closeModal.bind(this.modals);
    }
    
    setupIntersectionObservers() {
        const observer = createIntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                
                const el = entry.target;
                
                // Animate stat counters
                if (el.classList.contains('stat-num')) {
                    animateCounter(el, parseInt(el.dataset.target));
                }
                
                // Reveal cards
                if (el.classList.contains('book-card')) {
                    const delay = el.dataset.delay || 0;
                    setTimeout(() => el.classList.add('visible'), +delay);
                }
                
                // Reveal info items and booking card
                if (el.classList.contains('info-item') || el.classList.contains('booking-card')) {
                    el.classList.add('visible');
                }
                
                observer.unobserve(el);
            });
        });
        
        // Observe elements
        $$('.stat-num, .book-card, .info-item, .booking-card').forEach(el => {
            observer.observe(el);
        });
    }
    
    setupSmoothScrolling() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                const target = $(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
    
    setupBookCards() {
        // Browse buttons
        $$('.browse-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                if (window.showToast) {
                    showToast(
                        this.i18n.t('toast_exploring'),
                        this.i18n.t('toast_exploring_msg', { category }),
                        'info'
                    );
                }
            });
        });
        
        // Borrow buttons
        $$('.borrow-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.dataset.title;
                
                if (!this.auth.isAuthenticated()) {
                    if (window.showToast) {
                        showToast(
                            this.i18n.t('toast_login_required'),
                            this.i18n.t('toast_login_required_msg'),
                            'error'
                        );
                    }
                    window.openModal('loginModal');
                } else {
                    if (window.showToast) {
                        showToast(
                            this.i18n.t('toast_borrow_request'),
                            this.i18n.t('toast_borrow_request_msg', { title }),
                            'success'
                        );
                    }
                }
            });
        });
    }
    
    setupBookingHandlers() {
        const bookingButtons = $$('#heroBookBtn, #bookRoomBtn');
        
        bookingButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const day = new Date().getDay();
                
                if (day === 0 || day === 6) {
                    if (window.showToast) {
                        showToast(
                            this.i18n.t('toast_booking_unavailable'),
                            this.i18n.t('toast_booking_unavailable_msg'),
                            'error'
                        );
                    }
                    return;
                }
                
                if (!this.auth.isAuthenticated()) {
                    if (window.showToast) {
                        showToast(
                            this.i18n.t('toast_login_required'),
                            this.i18n.t('toast_login_required_msg'),
                            'error'
                        );
                    }
                    window.openModal('loginModal');
                } else {
                    window.openModal('bookingModal');
                }
            });
        });
    }
    
    // Toast notification system
    showToast(title, message, type = 'success') {
        const toastStack = $('#toastStack');
        if (!toastStack) return;
        
        const ICONS = {
            success: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
            error: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
            info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        };
        
        const toast = document.createElement('div');
        toast.className = `toast t-${type}`;
        toast.innerHTML = `
            <div class="toast-icon-wrap">${ICONS[type] || ICONS.info}</div>
            <div class="toast-text">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="toast-dismiss" aria-label="Dismiss">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div class="toast-progress"></div>
        `;
        
        toastStack.appendChild(toast);
        
        // Trigger animation
        requestAnimationFrame(() => requestAnimationFrame(() => {
            toast.classList.add('show');
        }));
        
        // Dismiss functionality
        const dismiss = () => {
            toast.classList.remove('show');
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 500);
        };
        
        toast.querySelector('.toast-dismiss').addEventListener('click', dismiss);
        setTimeout(dismiss, 4500);
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Main();
});

// Export for module usage
export default Main;
