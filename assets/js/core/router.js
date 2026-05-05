/* Router Module - Handle client-side routing */
export class Router {
    constructor() {
        this.routes = new Map();
        this.setupRouteHandlers();
    }
    
    setupRouteHandlers() {
        // Define route handlers
        this.routes.set('home', () => {
            this.showPublicView();
        });
        
        this.routes.set('dashboard', () => {
            if (window.app.currentUser) {
                this.showDashboardView();
            } else {
                window.location.hash = 'home';
            }
        });
        
        this.routes.set('collections', () => {
            this.scrollToSection('collections');
        });
        
        this.routes.set('services', () => {
            this.scrollToSection('services');
        });
        
        this.routes.set('location', () => {
            this.scrollToSection('location');
        });
    }
    
    navigate(route) {
        const handler = this.routes.get(route);
        if (handler) {
            handler();
        }
    }
    
    showPublicView() {
        const publicView = document.getElementById('publicView');
        const dashboardView = document.getElementById('dashboardView');
        if (publicView && dashboardView) {
            publicView.classList.add('active');
            dashboardView.classList.remove('active');
        }
    }
    
    showDashboardView() {
        const publicView = document.getElementById('publicView');
        const dashboardView = document.getElementById('dashboardView');
        if (publicView && dashboardView) {
            publicView.classList.remove('active');
            dashboardView.classList.add('active');
        }
    }
    
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Initialize hash-based routing
    init() {
        window.addEventListener('hashchange', () => {
            const route = window.location.hash.slice(1) || 'home';
            this.navigate(route);
        });
        
        // Handle initial route
        const initialRoute = window.location.hash.slice(1) || 'home';
        this.navigate(initialRoute);
    }
}

export const router = new Router();
