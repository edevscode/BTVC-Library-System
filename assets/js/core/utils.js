/* Utility Functions Module */

// Animation utilities
export const animateCounter = (el, target) => {
    const duration = 2000, start = Date.now();
    const update = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const val = Math.floor(ease * target);
        el.textContent = target >= 1000
            ? (val >= 1000 ? (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k+' : val + '+')
            : val + '+';
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target >= 1000
            ? (target / 1000) + 'k+'
            : target + '+';
    };
    requestAnimationFrame(update);
};

// DOM utilities
export const $ = (selector) => document.querySelector(selector);
export const $$ = (selector) => document.querySelectorAll(selector);

// Modal utilities
export const openModal = (id) => $(`#${id}`).classList.add('open');
export const closeModal = (id) => $(`#${id}`).classList.remove('open');

// Storage utilities
export const storage = {
    get: (key) => JSON.parse(localStorage.getItem(key)),
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    remove: (key) => localStorage.removeItem(keykey)
};

// Theme utilities
export const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('library-theme', theme);
};

export const getTheme = () => {
    return localStorage.getItem('library-theme') || 'dark';
};

// Intersection Observer utility
export const createIntersectionObserver = (callback, options = {}) => {
    const defaultOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };
    
    return new IntersectionObserver(callback, { ...defaultOptions, ...options });
};

// Debounce utility
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle utility
export const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// Format utilities
export const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date);
};

export const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
};

// Validation utilities
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

export const validateRequired = (value) => {
    return value && value.trim().length > 0;
};

// URL utilities
export const updateURLHash = (hash) => {
    window.location.hash = hash;
};

export const getURLHash = () => {
    return window.location.hash.slice(1);
};

// Device detection
export const isMobile = () => {
    return window.innerWidth <= 768;
};

export const isTablet = () => {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
};

export const isDesktop = () => {
    return window.innerWidth > 1024;
};
