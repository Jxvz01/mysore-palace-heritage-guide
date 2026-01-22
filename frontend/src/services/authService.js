import api from './api';

/**
 * Authentication Service
 * Handles login, logout, and user session management
 */

export const authService = {
    /**
     * Login user
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise} User data with token
     */
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        if (response.data.success) {
            const { token, ...user } = response.data.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            return response.data.data;
        }
        throw new Error(response.data.message || 'Login failed');
    },

    /**
     * Register new user
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise} User data with token
     */
    register: async (email, password) => {
        const response = await api.post('/auth/register', { email, password });
        if (response.data.success) {
            const { token, ...user } = response.data.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            return response.data.data;
        }
        throw new Error(response.data.message || 'Registration failed');
    },

    /**
     * Logout user
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    /**
     * Get current user from localStorage
     * @returns {Object|null} User object or null
     */
    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    /**
     * Get auth token
     * @returns {string|null}
     */
    getToken: () => {
        return localStorage.getItem('token');
    }
};

export default authService;
