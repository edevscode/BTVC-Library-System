/* Modals Component Module */
import { $, $$ } from '../core/utils.js';

export class ModalsComponent {
    constructor() {
        this.modals = $$('.modal-backdrop');
        this.init();
    }
    
    init() {
        this.setupModalTriggers();
        this.setupModalClosers();
        this.setupEscapeKey();
        this.setupLoginModal();
        this.setupBookingModal();
    }
    
    setupModalTriggers() {
        // Login modal triggers
        const loginBtns = $$('[data-modal="login"]');
        loginBtns.forEach(btn => {
            btn.addEventListener('click', () => this.openModal('loginModal'));
        });
        
        // Booking modal triggers
        const bookingBtns = $$('[data-modal="booking"]');
        bookingBtns.forEach(btn => {
            btn.addEventListener('click', () => this.openModal('bookingModal'));
        });
    }
    
    setupModalClosers() {
        // Close buttons
        const closeButtons = $$('[data-close-modal]');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = btn.getAttribute('data-close-modal') || 
                               btn.closest('.modal-backdrop').id;
                this.closeModal(modalId);
            });
        });
        
        // Close on backdrop click
        this.modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }
    
    setupEscapeKey() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModals = $$('.modal-backdrop.open');
                openModals.forEach(modal => this.closeModal(modal.id));
            }
        });
    }
    
    setupLoginModal() {
        const loginForm = $('#loginForm');
        const usernameInput = $('#username');
        const passwordInput = $('#password');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
        
        // Auto-focus first input
        if (loginForm) {
            loginForm.addEventListener('click', () => {
                if (usernameInput && usernameInput.value === '') {
                    usernameInput.focus();
                }
            });
        }
    }
    
    setupBookingModal() {
        const dayPills = $$('.day-pill');
        const confirmBtn = $('#confirmBooking');
        let selectedDay = null;
        
        dayPills.forEach(pill => {
            pill.addEventListener('click', () => {
                // Remove selected class from all pills
                dayPills.forEach(p => p.classList.remove('selected'));
                
                // Add selected class to clicked pill
                pill.classList.add('selected');
                selectedDay = pill.dataset.day;
                
                // Enable confirm button
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                }
            });
        });
        
        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                this.handleBooking(selectedDay);
            });
        }
    }
    
    openModal(modalId) {
        const modal = $(`#${modalId}`);
        if (modal) {
            modal.classList.add('open');
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
            
            // Focus management
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }
            
            // Add ARIA attributes
            modal.setAttribute('aria-hidden', 'false');
        }
    }
    
    closeModal(modalId) {
        const modal = $(`#${modalId}`);
        if (modal) {
            modal.classList.remove('open');
            
            // Restore body scroll
            document.body.style.overflow = '';
            
            // Update ARIA attributes
            modal.setAttribute('aria-hidden', 'true');
            
            // Reset form if it's a form modal
            const form = modal.querySelector('form');
            if (form) {
                form.reset();
            }
            
            // Reset booking modal
            if (modalId === 'bookingModal') {
                this.resetBookingModal();
            }
        }
    }
    
    handleLogin() {
        const username = $('#username').value;
        const password = $('#password').value;
        
        if (window.app && window.app.login(username, password)) {
            this.closeModal('loginModal');
            
            if (window.showToast) {
                showToast('Welcome back!', `Logged in as ${window.app.currentUser.name}`, 'success');
            }
        } else {
            if (window.showToast) {
                showToast('Login Failed', 'Invalid username or password.', 'error');
            }
        }
    }
    
    handleBooking(day) {
        if (!day) return;
        
        // Check if user is logged in
        if (!window.app || !window.app.currentUser) {
            if (window.showToast) {
                showToast('Login Required', 'You must be logged in to book a study room.', 'error');
            }
            this.closeModal('bookingModal');
            this.openModal('loginModal');
            return;
        }
        
        // Check if it's a weekday
        const today = new Date().getDay();
        if (today === 0 || today === 6) {
            if (window.showToast) {
                showToast('Booking Unavailable', 'Study rooms can only be booked on weekdays.', 'error');
            }
            return;
        }
        
        // Confirm booking
        if (window.showToast) {
            showToast('Reservation Confirmed', `Study room booked for ${day}. Confirmation sent.`, 'success');
        }
        
        this.closeModal('bookingModal');
    }
    
    resetBookingModal() {
        const dayPills = $$('.day-pill');
        const confirmBtn = $('#confirmBooking');
        
        // Remove selected class from all pills
        dayPills.forEach(pill => pill.classList.remove('selected'));
        
        // Disable confirm button
        if (confirmBtn) {
            confirmBtn.disabled = true;
        }
    }
    
    // Public methods
    closeAllModals() {
        const openModals = $$('.modal-backdrop.open');
        openModals.forEach(modal => this.closeModal(modal.id));
    }
    
    isModalOpen(modalId) {
        const modal = $(`#${modalId}`);
        return modal ? modal.classList.contains('open') : false;
    }
}

export default ModalsComponent;
