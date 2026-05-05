/* Authentication Service Module */
import { storage } from '../core/utils.js';

export class AuthService {
    constructor() {
        this.currentUser = this.loadUser();
        this.loginCallbacks = [];
        this.logoutCallbacks = [];
    }
    
    // Load user from storage
    loadUser() {
        return storage.get('libraryUser');
    }
    
    // Save user to storage
    saveUser(user) {
        storage.set('libraryUser', user);
        this.currentUser = user;
    }
    
    // Clear user from storage
    clearUser() {
        storage.remove('libraryUser');
        this.currentUser = null;
    }
    
    // Login method
    async login(credentials) {
        const { username, password } = credentials;
        
        try {
            // For demo purposes, use mock authentication
            const mockUser = this.validateMockCredentials(username, password);
            
            if (mockUser) {
                this.saveUser(mockUser);
                this.notifyLogin(mockUser);
                return { success: true, user: mockUser };
            } else {
                return { success: false, error: 'Invalid credentials' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Login failed' };
        }
    }
    
    // Logout method
    logout() {
        const user = this.currentUser;
        this.clearUser();
        this.notifyLogout(user);
        return { success: true };
    }
    
    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }
    
    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }
    
    // Update user profile
    async updateProfile(updates) {
        if (!this.currentUser) {
            return { success: false, error: 'Not authenticated' };
        }
        
        try {
            const updatedUser = { ...this.currentUser, ...updates };
            this.saveUser(updatedUser);
            return { success: true, user: updatedUser };
        } catch (error) {
            console.error('Profile update error:', error);
            return { success: false, error: 'Update failed' };
        }
    }
    
    // Change password
    async changePassword(oldPassword, newPassword) {
        if (!this.currentUser) {
            return { success: false, error: 'Not authenticated' };
        }
        
        try {
            // For demo, just validate that old password matches current
            if (oldPassword !== 'password123') {
                return { success: false, error: 'Current password is incorrect' };
            }
            
            // In a real app, you would update the password on the server
            return { success: true };
        } catch (error) {
            console.error('Password change error:', error);
            return { success: false, error: 'Password change failed' };
        }
    }
    
    // Validate mock credentials (for demo purposes)
    validateMockCredentials(username, password) {
        const MOCK_USERS = [
            {
                username: 'btvc_student',
                password: 'password123',
                name: 'BTVC Student',
                avatar: 'BS',
                role: 'student',
                id: 'student_001'
            },
            {
                username: 'faculty_demo',
                password: 'faculty123',
                name: 'Faculty Member',
                avatar: 'FM',
                role: 'faculty',
                id: 'faculty_001'
            }
        ];
        
        return MOCK_USERS.find(user => 
            user.username === username && user.password === password
        );
    }
    
    // Event listeners
    onLogin(callback) {
        this.loginCallbacks.push(callback);
    }
    
    onLogout(callback) {
        this.logoutCallbacks.push(callback);
    }
    
    // Notify callbacks
    notifyLogin(user) {
        this.loginCallbacks.forEach(callback => callback(user));
    }
    
    notifyLogout(user) {
        this.logoutCallbacks.forEach(callback => callback(user));
    }
    
    // Session validation
    async validateSession() {
        if (!this.currentUser) {
            return { valid: false };
        }
        
        try {
            // In a real app, you would validate the session with the server
            // For demo, we'll just check if the user exists in storage
            const storedUser = this.loadUser();
            if (storedUser && storedUser.id === this.currentUser.id) {
                return { valid: true, user: storedUser };
            } else {
                this.clearUser();
                return { valid: false };
            }
        } catch (error) {
            console.error('Session validation error:', error);
            return { valid: false };
        }
    }
    
    // Get user permissions
    getPermissions() {
        if (!this.currentUser) {
            return [];
        }
        
        const rolePermissions = {
            student: ['view_books', 'borrow_books', 'reserve_rooms'],
            faculty: ['view_books', 'borrow_books', 'reserve_rooms', 'manage_reservations'],
            admin: ['view_books', 'borrow_books', 'reserve_rooms', 'manage_reservations', 'manage_users', 'manage_catalog']
        };
        
        return rolePermissions[this.currentUser.role] || [];
    }
    
    // Check if user has specific permission
    hasPermission(permission) {
        const permissions = this.getPermissions();
        return permissions.includes(permission);
    }
}

export default AuthService;
