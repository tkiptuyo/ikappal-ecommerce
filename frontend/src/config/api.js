// API configuration for different environments
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://ikappal-shop.netlify.app'
  : 'http://localhost:5001';

export default API_BASE_URL;
