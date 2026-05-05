/* Header Component Module */
import { $, $$, throttle } from '../core/utils.js';

export class HeaderComponent {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupScrollEffect();
        this.setupLanguageSwitcher();
        this.setupThemeToggle();
        this.setupProfileDropdown();
        this.setupLoginButton();
        this.setupDashboardHeader();
    }
    
    setupScrollEffect() {
        const publicHeader = $('#publicHeader');
        const dashHeader = $('#dashHeader');
        
        const handleScroll = throttle(() => {
            if (publicHeader) {
                publicHeader.classList.toggle('scrolled', window.scrollY > 40);
            }
            if (dashHeader) {
                dashHeader.classList.toggle('scrolled', window.scrollY > 40);
            }
        }, 16);
        
        window.addEventListener('scroll', handleScroll, { passive: true });
    }
    
    setupLanguageSwitcher() {
        const langBtn = $('#langBtn');
        const langMenu = $('#langMenu');
        const currentLangLabel = $('#currentLangLabel');
        
        if (!langBtn || !langMenu) return;
        
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', () => {
            langMenu.classList.remove('show');
        });
        
        $$('.lang-item').forEach(item => {
            item.addEventListener('click', () => {
                const lang = item.getAttribute('data-lang');
                this.changeLanguage(lang);
                currentLangLabel.textContent = lang.toUpperCase();
                $$('.lang-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                langMenu.classList.remove('show');
            });
        });
    }
    
    changeLanguage(lang) {
        // Translation logic would go here
        console.log(`Language changed to: ${lang}`);
        // This would integrate with the i18n service
    }
    
    setupThemeToggle() {
        const themeToggle = $('#themeToggle');
        const dashThemeToggle = $('#dashThemeToggle');
        
        const toggleTheme = () => {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const newTheme = isLight ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('library-theme', newTheme);
            
            // Show toast notification
            if (window.showToast) {
                showToast(
                    isLight ? 'Dark Mode' : 'Light Mode', 
                    `Switched to ${newTheme} theme.`, 
                    'info'
                );
            }
        };
        
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
        
        if (dashThemeToggle) {
            dashThemeToggle.addEventListener('click', toggleTheme);
        }
        
        // Load saved theme
        const savedTheme = localStorage.getItem('library-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
    setupProfileDropdown() {
        const profileDropdown = $('#profileDropdown');
        const dropdownMenu = $('#dropdownMenu');
        
        if (!profileDropdown || !dropdownMenu) return;
        
        profileDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', () => {
            dropdownMenu.classList.remove('show');
        });
    }
    
    setupLoginButton() {
        const loginBtn = $('#loginBtn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                if (window.openModal) {
                    openModal('loginModal');
                }
            });
        }
    }
    
    setupDashboardHeader() {
        const profileDropdownDash = $('#profileDropdownDash');
        const dropdownMenuDash = $('#dropdownMenuDash');
        const logoutBtnDash = $('#logoutBtnDash');
        
        if (profileDropdownDash && dropdownMenuDash) {
            profileDropdownDash.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdownMenuDash.classList.toggle('show');
            });
            
            document.addEventListener('click', () => {
                dropdownMenuDash.classList.remove('show');
            });
        }
        
        if (logoutBtnDash) {
            logoutBtnDash.addEventListener('click', (e) => {
                e.preventDefault();
                if (window.app) {
                    window.app.logout();
                    if (window.showToast) {
                        showToast('Logged Out', "You've been signed out successfully.", 'info');
                    }
                }
            });
        }
    }
    
    updateLoginUI(user) {
        const loginBtn = $('#loginBtn');
        const profileDropdown = $('#profileDropdown');
        const userName = $('#userName');
        const userAvatar = $('#userAvatar');
        
        if (user && profileDropdown) {
            if (loginBtn) loginBtn.style.display = 'none';
            profileDropdown.classList.add('show');
            if (userName) userName.textContent = user.name;
            if (userAvatar) userAvatar.textContent = user.avatar;
        }
    }
    
    updateLogoutUI() {
        const loginBtn = $('#loginBtn');
        const profileDropdown = $('#profileDropdown');
        const dropdownMenu = $('#dropdownMenu');
        
        if (loginBtn) loginBtn.style.display = '';
        if (profileDropdown) profileDropdown.classList.remove('show');
        if (dropdownMenu) dropdownMenu.classList.remove('show');
    }
}

export default HeaderComponent;
