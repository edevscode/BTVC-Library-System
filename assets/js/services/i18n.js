/* Internationalization Service Module */
import { storage } from '../core/utils.js';

export class I18nService {
    constructor() {
        this.currentLang = this.loadLanguage() || 'en';
        this.translations = {
            en: {
                nav_home: 'Home',
                nav_collections: 'Collections',
                nav_services: 'Services',
                nav_location: 'Location',
                login: 'Login',
                hero_title_1: 'The Modern',
                hero_title_2: 'Library.',
                hero_subtitle: 'A quiet space for big ideas and technical innovation in the heart of Balagtas.',
                search: 'Explore',
                search_placeholder: 'Search books, journals, papers...',
                tag_new: 'New Arrivals',
                tag_visit: 'Visit Us',
                coll_title: 'Explore Our Collections',
                coll_subtitle: 'Discover the latest additions to our technical and creative collections.',
                stats_books: 'Total Books',
                stats_eresources: 'E-Resources',
                stats_members: 'Active Members',
                stats_pc: 'PC Terminals',
                btn_browse: 'Browse',
                btn_borrow: 'Borrow',
                visit_title: 'Visit Us Today',
                visit_subtitle: 'Our doors are open to all students and local residents of Balagtas.',
                label_location: 'Location',
                label_hours: 'Operating Hours',
                label_contact: 'Contact',
                book_room_title: 'Book a Study Room',
                book_room_desc: 'Reserve a quiet space for your group project or research session.',
                btn_check: 'Check Availability',
                modal_schedule_title: 'Schedule Your Session',
                modal_schedule_desc: 'Select an available school day for your study room reservation.',
                btn_confirm_booking: 'Confirm Reservation',
                day_mon: 'Monday',
                day_tue: 'Tuesday',
                day_wed: 'Wednesday',
                day_thu: 'Thursday',
                day_fri: 'Friday',
                toast_login_success: 'Welcome back!',
                toast_login_success_msg: 'Logged in as {name}',
                toast_login_failed: 'Login Failed',
                toast_login_failed_msg: 'Invalid username or password.',
                toast_logout: 'Logged Out',
                toast_logout_msg: "You've been signed out successfully.",
                toast_theme_changed: '{theme} Mode',
                toast_theme_changed_msg: 'Switched to {theme} theme.',
                toast_lang_changed: 'Language Changed',
                toast_lang_changed_en: 'Switched to English',
                toast_lang_changed_fil: 'Filipino ang napili',
                toast_searching: 'Searching…',
                toast_searching_msg: 'Looking for "{query}" in the catalog.',
                toast_booking_confirmed: 'Reservation Confirmed',
                toast_booking_confirmed_msg: 'Study room booked for {day}. Confirmation sent.',
                toast_booking_unavailable: 'Booking Unavailable',
                toast_booking_unavailable_msg: 'Study rooms can only be booked on weekdays.',
                toast_login_required: 'Login Required',
                toast_login_required_msg: 'You must be logged in to book a study room.',
                toast_exploring: 'Exploring Collection',
                toast_exploring_msg: 'Opening {category} archive…',
                toast_borrow_request: 'Request Sent',
                toast_borrow_request_msg: 'Borrow request for "{title}" submitted.'
            },
            fil: {
                nav_home: 'Home',
                nav_collections: 'Koleksyon',
                nav_services: 'Serbisyo',
                nav_location: 'Lokasyon',
                login: 'Mag-login',
                hero_title_1: 'Ang Modernong',
                hero_title_2: 'Silid-aklatan.',
                hero_subtitle: 'Isang tahimik na espasyo para sa malalaking ideya at teknikal na inobasyon sa puso ng Balagtas.',
                search: 'Maghanap',
                search_placeholder: 'Maghanap ng libro, journal, o papers...',
                tag_new: 'Mga Bagong Dating',
                tag_visit: 'Bisitahin Kami',
                coll_title: 'Tuklasin ang Aming Koleksyon',
                coll_subtitle: 'Tuklasin ang mga bagong dagdag sa aming modernong koleksyon.',
                stats_books: 'Kabuuan ng Libro',
                stats_eresources: 'E-Resources',
                stats_members: 'Aktibong Miyembro',
                stats_pc: 'PC Terminals',
                btn_browse: 'Tumingin',
                btn_borrow: 'Hiram',
                visit_title: 'Bisitahin Kami Ngayon',
                visit_subtitle: 'Bukas ang aming pinto para sa lahat ng estudyante at residente ng Balagtas.',
                label_location: 'Lokasyon',
                label_hours: 'Oras ng Operasyon',
                label_contact: 'Kontak',
                book_room_title: 'Mag-book ng Study Room',
                book_room_desc: 'Mag-reserve ng tahimik na lugar para sa inyong group project o research.',
                btn_check: 'Tingnan ang Availability',
                modal_schedule_title: 'I-schedule ang Inyong Session',
                modal_schedule_desc: 'Pumili ng araw para sa inyong study room reservation.',
                btn_confirm_booking: 'Kumpirmahin ang Reservation',
                day_mon: 'Lunes',
                day_tue: 'Martes',
                day_wed: 'Miyerkules',
                day_thu: 'Huwebes',
                day_fri: 'Biyernes',
                toast_login_success: 'Maligayang Pagbalik!',
                toast_login_success_msg: 'Naka-login bilang {name}',
                toast_login_failed: 'Login Nabigo',
                toast_login_failed_msg: 'Maling username o password.',
                toast_logout: 'Naka-logout Na',
                toast_logout_msg: 'Matagumpay kang naka-sign out.',
                toast_theme_changed: '{theme} Mode',
                toast_theme_changed_msg: 'Na-switch sa {theme} theme.',
                toast_lang_changed: 'Wika ay Binago',
                toast_lang_changed_en: 'English ang napili',
                toast_lang_changed_fil: 'Filipino ang napili',
                toast_searching: 'Naghahanap…',
                toast_searching_msg: 'Naghahanap ng "{query}" sa catalog.',
                toast_booking_confirmed: 'Reservation Kumpirmado',
                toast_booking_confirmed_msg: 'Study room na-book para sa {day}. Ipinadala ang confirmation.',
                toast_booking_unavailable: 'Booking Hindi Available',
                toast_booking_unavailable_msg: 'Ang study rooms ay pwede lang i-book sa weekdays.',
                toast_login_required: 'Kailangan ang Login',
                toast_login_required_msg: 'Kailangan mong mag-login para mag-book ng study room.',
                toast_exploring: 'Tumatalakay sa Koleksyon',
                toast_exploring_msg: 'Binubuksan ang {category} archive…',
                toast_borrow_request: 'Request Ipinadala',
                toast_borrow_request_msg: 'Ipinadala ang borrow request para sa "{title}".'
            }
        };
        
        this.init();
    }
    
    init() {
        this.applyLanguage(this.currentLang);
        this.setupLanguageSwitcher();
    }
    
    // Load saved language
    loadLanguage() {
        return storage.get('library-language') || 'en';
    }
    
    // Save language preference
    saveLanguage(lang) {
        storage.set('library-language', lang);
        this.currentLang = lang;
    }
    
    // Apply language to the page
    applyLanguage(lang) {
        // Update elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[lang][key]) {
                element.textContent = this.translations[lang][key];
            }
        });
        
        // Update elements with data-i18n-placeholder attribute
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (this.translations[lang][key]) {
                element.placeholder = this.translations[lang][key];
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update language switcher display
        const currentLangLabel = document.getElementById('currentLangLabel');
        if (currentLangLabel) {
            currentLangLabel.textContent = lang.toUpperCase();
        }
        
        // Update active language item
        document.querySelectorAll('.lang-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-lang') === lang);
        });
    }
    
    // Get translation
    t(key, params = {}) {
        const translation = this.translations[this.currentLang][key];
        if (!translation) return key;
        
        // Replace parameters in translation
        return Object.keys(params).reduce((str, param) => {
            return str.replace(new RegExp(`{${param}}`, 'g'), params[param]);
        }, translation);
    }
    
    // Change language
    changeLanguage(lang) {
        if (!this.translations[lang]) {
            console.warn(`Language ${lang} not supported`);
            return;
        }
        
        this.saveLanguage(lang);
        this.applyLanguage(lang);
        
        // Show notification
        if (window.showToast) {
            showToast(
                this.t('toast_lang_changed'),
                this.t(`toast_lang_changed_${lang}`),
                'info'
            );
        }
    }
    
    // Setup language switcher
    setupLanguageSwitcher() {
        const langItems = document.querySelectorAll('.lang-item');
        
        langItems.forEach(item => {
            item.addEventListener('click', () => {
                const lang = item.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
    }
    
    // Get available languages
    getAvailableLanguages() {
        return Object.keys(this.translations).map(lang => ({
            code: lang,
            name: this.getLanguageName(lang)
        }));
    }
    
    // Get language name
    getLanguageName(lang) {
        const names = {
            en: 'English',
            fil: 'Filipino'
        };
        return names[lang] || lang;
    }
    
    // Get current language
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    // Add new translations
    addTranslations(lang, translations) {
        if (!this.translations[lang]) {
            this.translations[lang] = {};
        }
        Object.assign(this.translations[lang], translations);
    }
    
    // Format date according to current language
    formatDate(date) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        
        if (this.currentLang === 'fil') {
            return date.toLocaleDateString('fil-PH', options);
        }
        
        return date.toLocaleDateString('en-US', options);
    }
    
    // Format number according to current language
    formatNumber(number) {
        if (this.currentLang === 'fil') {
            return number.toLocaleString('fil-PH');
        }
        
        return number.toLocaleDateString('en-US');
    }
}

export default I18nService;
