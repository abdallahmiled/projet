// api.js - Service pour les appels API (User + Owner)
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';  // Backend port 5000 

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - يضيف token أوتوماتيكياً
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Restaurants
export const getRestaurants = () => api.get('/restaurants');
export const getRestaurant = (id) => api.get(`/restaurants/${id}`);
export const createRestaurant = (data) => api.post('/restaurants', data);

// Owner Restaurants (جديد)
export const getOwnerRestaurants = () => api.get('/restaurants/owner');
export const createOwnerRestaurant = (data) => api.post('/restaurants/owner', data);
export const updateOwnerRestaurant = (id, data) => api.put(`/restaurants/owner/${id}`, data);

// Foods
export const getFoods = () => api.get('/foods');
export const getFood = (id) => api.get(`/foods/${id}`);
export const getRestaurantMenu = (restaurantId) => 
  api.get(`/foods/restaurant/${restaurantId}`);

// Auth (مُجّدد)
export const registerUser = (data) => api.post('/auth/register/user', data);        // عميل
export const registerOwner = (data) => api.post('/auth/register/owner', data);      // صاحب مطعم
export const loginUser = (data) => api.post('/auth/login', data);                   // مشترك

// Commandes
export const createCommande = (data) => api.post('/commandes', data);
export const getCommandes = (params) => api.get('/commandes', { params });

export default api;
