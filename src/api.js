// API utility functions for the application

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Authentication API functions
export const authAPI = {
  // Login user
  login: async (username, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  },

  // Logout user
  logout: async () => {
    return apiRequest('/auth/logout', {
      method: 'POST',
    });
  },

  // Get current user
  getCurrentUser: async () => {
    return apiRequest('/auth/me');
  },
};

// Dashboard API functions
export const dashboardAPI = {
  // Get dashboard overview data
  getOverview: async () => {
    return apiRequest('/dashboard/overview');
  },

  // Get analytics data
  getAnalytics: async (dateRange = '7d') => {
    return apiRequest(`/dashboard/analytics?range=${dateRange}`);
  },

  // Get user statistics
  getUserStats: async () => {
    return apiRequest('/dashboard/users/stats');
  },
};

// User management API functions
export const userAPI = {
  // Get all users
  getUsers: async (page = 1, limit = 10) => {
    return apiRequest(`/users?page=${page}&limit=${limit}`);
  },

  // Get user by ID
  getUser: async (userId) => {
    return apiRequest(`/users/${userId}`);
  },

  // Create new user
  createUser: async (userData) => {
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Update user
  updateUser: async (userId, userData) => {
    return apiRequest(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  // Delete user
  deleteUser: async (userId) => {
    return apiRequest(`/users/${userId}`, {
      method: 'DELETE',
    });
  },
};

// Settings API functions
export const settingsAPI = {
  // Get application settings
  getSettings: async () => {
    return apiRequest('/settings');
  },

  // Update application settings
  updateSettings: async (settings) => {
    return apiRequest('/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },
};

// Mock data for development (when backend is not available)
export const mockData = {
  overview: {
    totalUsers: 1234,
    activeSessions: 89,
    revenue: 12345,
    growth: 12.5
  },
  analytics: {
    pageViews: [120, 150, 180, 200, 160, 190, 220],
    users: [80, 100, 120, 140, 110, 130, 150],
    revenue: [1000, 1200, 1500, 1800, 1400, 1600, 2000]
  },
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'active' }
  ]
};

// Utility function to check if we're in development mode
export const isDevelopment = () => {
  return process.env.NODE_ENV === 'development';
};

// Utility function to get mock data when API is not available
export const getMockData = (endpoint) => {
  if (!isDevelopment()) return null;
  
  switch (endpoint) {
    case '/dashboard/overview':
      return Promise.resolve(mockData.overview);
    case '/dashboard/analytics':
      return Promise.resolve(mockData.analytics);
    case '/users':
      return Promise.resolve(mockData.users);
    default:
      return null;
  }
};

export default {
  authAPI,
  dashboardAPI,
  userAPI,
  settingsAPI,
  mockData,
  isDevelopment,
  getMockData
};
