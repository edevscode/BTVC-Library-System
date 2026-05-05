/* Core Application Module */
export class LibraryApp {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('libraryUser')) || null;
        this.init();
    }
    
    init() {
        this.restoreSession();
        this.setupRouting();
        this.attachEventListeners();
    }
    
    restoreSession() {
        if (this.currentUser) {
            this.goToUserDashboard();
        } else {
            this.goToHomepage();
        }
    }
    
    setupRouting() {
        window.addEventListener('hashchange', () => {
            const route = window.location.hash.slice(1) || 'home';
            this.navigateTo(route);
        });
    }
    
    navigateTo(route) {
        if (route === 'home') this.goToHomepage();
        else if (route === 'dashboard') {
            if (this.currentUser) this.goToUserDashboard();
            else { window.location.hash = 'home'; }
        }
    }
    
    goToHomepage() {
        const publicView = document.getElementById('publicView');
        const dashboardView = document.getElementById('dashboardView');
        if (publicView && dashboardView) {
            publicView.classList.add('active');
            dashboardView.classList.remove('active');
        }
    }
    
    goToUserDashboard() {
        if (!this.currentUser) return;
        const publicView = document.getElementById('publicView');
        const dashboardView = document.getElementById('dashboardView');
        if (publicView && dashboardView) {
            publicView.classList.remove('active');
            dashboardView.classList.add('active');
        }
        this.updateDashboard();
    }
    
    updateDashboard() {
        if (!this.currentUser) return;
        document.getElementById('dashUserName').textContent = this.currentUser.name;
        document.getElementById('dashUserAvatar').textContent = this.currentUser.avatar;
        if (document.getElementById('dashNameDisplay')) {
            document.getElementById('dashNameDisplay').textContent = this.currentUser.name.split(' ')[0];
        }
    }
    
    login(username, password) {
        const MOCK = { username: 'btvc_student', password: 'password123', name: 'BTVC Student', avatar: 'BS' };
        if (username === MOCK.username && password === MOCK.password) {
            this.currentUser = MOCK;
            localStorage.setItem('libraryUser', JSON.stringify(this.currentUser));
            this.setLoginUI();
            this.goToUserDashboard();
            return true;
        }
        return false;
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('libraryUser');
        this.setLogoutUI();
        this.goToHomepage();
        window.location.hash = 'home';
    }
    
    setLoginUI() {
        document.getElementById('loginBtn').style.display = 'none';
        const pd = document.getElementById('profileDropdown');
        if (pd) pd.classList.add('show');
        document.getElementById('userName').textContent = this.currentUser.name;
        document.getElementById('userAvatar').textContent = this.currentUser.avatar;
    }
    
    setLogoutUI() {
        document.getElementById('loginBtn').style.display = '';
        document.getElementById('profileDropdown').classList.remove('show');
        document.getElementById('dropdownMenu').classList.remove('show');
    }

    attachEventListeners() {
        // Views are now self-contained, no need to manage nav link visibility
        // Each view has its own header with appropriate navigation
    }
}

// Global app instance
export const app = new LibraryApp();
