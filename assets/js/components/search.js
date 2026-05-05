/* Search Component Module */
import { $, $$, debounce } from '../core/utils.js';

export class SearchComponent {
    constructor() {
        this.searchOverlay = $('#searchModal');
        this.modalSearchInput = $('#modalSearchInput');
        this.mainSearchInput = $('#mainSearchInput');
        this.openSearchBtn = $('#openSearchModal');
        this.closeSearchBtn = $('#closeSearchModal');
        
        this.init();
    }
    
    init() {
        this.setupSearchTriggers();
        this.setupSearchInput();
        this.setupQuickLinks();
        this.setupKeyboardShortcuts();
    }
    
    setupSearchTriggers() {
        // Open search from main search input
        if (this.mainSearchInput) {
            this.mainSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.openSearch();
                }
            });
        }
        
        // Open search from button
        if (this.openSearchBtn) {
            this.openSearchBtn.addEventListener('click', () => this.openSearch());
        }
        
        // Close search
        if (this.closeSearchBtn) {
            this.closeSearchBtn.addEventListener('click', () => this.closeSearch());
        }
        
        // Close on backdrop click
        if (this.searchOverlay) {
            this.searchOverlay.addEventListener('click', (e) => {
                if (e.target === this.searchOverlay) {
                    this.closeSearch();
                }
            });
        }
    }
    
    setupSearchInput() {
        if (!this.modalSearchInput) return;
        
        // Handle search submission
        this.modalSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                    this.performSearch(query);
                }
            }
        });
        
        // Live search with debounce
        const debouncedSearch = debounce((query) => {
            this.performLiveSearch(query);
        }, 300);
        
        this.modalSearchInput.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
    }
    
    setupQuickLinks() {
        const quickLinks = $$('.ql-item');
        
        quickLinks.forEach(link => {
            link.addEventListener('click', () => {
                const category = this.extractCategoryFromLink(link);
                this.searchCategory(category);
                this.closeSearch();
            });
        });
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Open search with '/' key
            if (e.key === '/' && 
                !this.searchOverlay.classList.contains('open') && 
                document.activeElement.tagName !== 'INPUT') {
                e.preventDefault();
                this.openSearch();
            }
            
            // Close search with Escape
            if (e.key === 'Escape' && this.searchOverlay.classList.contains('open')) {
                this.closeSearch();
            }
        });
    }
    
    openSearch() {
        if (this.searchOverlay) {
            this.searchOverlay.classList.add('open');
            // Focus input after animation
            setTimeout(() => {
                if (this.modalSearchInput) {
                    this.modalSearchInput.focus();
                }
            }, 100);
        }
    }
    
    closeSearch() {
        if (this.searchOverlay) {
            this.searchOverlay.classList.remove('open');
            if (this.modalSearchInput) {
                this.modalSearchInput.value = '';
            }
        }
    }
    
    performSearch(query) {
        console.log(`Searching for: ${query}`);
        
        // Show loading state
        if (window.showToast) {
            showToast('Searching…', `Looking for "${query}" in the catalog.`, 'info');
        }
        
        // Simulate search API call
        setTimeout(() => {
            this.handleSearchResults(query, []);
        }, 1000);
        
        this.closeSearch();
    }
    
    performLiveSearch(query) {
        if (!query.trim()) {
            this.clearLiveResults();
            return;
        }
        
        console.log(`Live search: ${query}`);
        // Implement live search logic here
    }
    
    searchCategory(category) {
        console.log(`Searching category: ${category}`);
        
        if (window.showToast) {
            showToast('Exploring Collection', `Opening ${category} archive…`, 'info');
        }
        
        // Navigate to category page
        window.location.hash = `category/${category.toLowerCase()}`;
    }
    
    handleSearchResults(query, results) {
        console.log(`Search results for "${query}":`, results);
        
        if (results.length === 0) {
            if (window.showToast) {
                showToast('No Results', `No items found for "${query}"`, 'error');
            }
        } else {
            if (window.showToast) {
                showToast('Search Complete', `Found ${results.length} results for "${query}"`, 'success');
            }
            // Display results
            this.displayResults(results);
        }
    }
    
    displayResults(results) {
        // Implement results display logic
        console.log('Displaying results:', results);
    }
    
    clearLiveResults() {
        // Clear live search results
        console.log('Clearing live search results');
    }
    
    extractCategoryFromLink(link) {
        const strongElement = link.querySelector('strong');
        return strongElement ? strongElement.textContent : 'Unknown';
    }
}

export default SearchComponent;
