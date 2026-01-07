import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Avatar API
export const avatarApi = {
  // Generate avatar from image
  generate: (formData) => {
    return api.post('/avatars/generate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get user avatars
  getAvatars: (userId) => {
    return api.get(`/avatars/user/${userId}`);
  },

  // Update avatar measurements
  updateMeasurements: (avatarId, measurements) => {
    return api.put(`/avatars/${avatarId}/measurements`, { measurements });
  },

  // Get avatar poses
  getPoses: (avatarId) => {
    return api.get(`/avatars/${avatarId}/poses`);
  }
};

// Clothing API
export const clothingApi = {
  // Upload clothing image
  upload: (formData) => {
    return api.post('/clothing/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Generate 3D model from image
  generate3D: (imageData, options) => {
    return api.post('/clothing/generate-3d', {
      image: imageData,
      ...options
    });
  },

  // Get user's clothing items
  getUserClothing: (userId) => {
    return api.get(`/clothing/user/${userId}`);
  },

  // Get clothing by category
  getByCategory: (category) => {
    return api.get(`/clothing/category/${category}`);
  },

  // Update clothing fit parameters
  updateFit: (clothingId, fitSettings) => {
    return api.put(`/clothing/${clothingId}/fit`, { fitSettings });
  },

  // Scrape e-commerce site
  scrapeProduct: (url) => {
    return api.post('/clothing/scrape', { url });
  }
};

// Fitting room API
export const fittingRoomApi = {
  // Try clothing on avatar
  tryOn: (avatarId, clothingId) => {
    return api.post('/fitting/try-on', { avatarId, clothingId });
  },

  // Save fitting session
  saveSession: (sessionData) => {
    return api.post('/fitting/save', sessionData);
  },

  // Get fitting history
  getHistory: (userId) => {
    return api.get(`/fitting/history/${userId}`);
  }
};

// E-commerce integration
export const ecommerceApi = {
  // Get product info from URL
  getProductInfo: (url) => {
    return api.post('/ecommerce/product-info', { url });
  },

  // Get similar products
  getSimilarProducts: (productId) => {
    return api.get(`/ecommerce/similar/${productId}`);
  },

  // Get purchase link
  getPurchaseLink: (productId) => {
    return api.get(`/ecommerce/purchase-link/${productId}`);
  }
};

export default api;