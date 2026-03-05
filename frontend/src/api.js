import axios from 'axios';

// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API endpoints
export const API_ENDPOINTS = {
  WHATSAPP: '/whatsapp',
  HEALTH_ALERT: '/health-alert',
  HEALTH_CHECK: '/health',
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await apiClient.get(API_ENDPOINTS.HEALTH_CHECK);
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

// Send message to chatbot
export const sendMessage = async (message) => {
  try {
    const response = await apiClient.post(API_ENDPOINTS.WHATSAPP, {
      Body: message,
      From: 'web:user', // Identify as web user
    });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

// Send health alert
export const sendHealthAlert = async (userPhone, diseaseName, alertMessage) => {
  try {
    const response = await apiClient.post(API_ENDPOINTS.HEALTH_ALERT, {
      user_phone: userPhone,
      disease_name: diseaseName,
      alert_message: alertMessage,
    });
    return response.data;
  } catch (error) {
    console.error('Error sending health alert:', error);
    throw error;
  }
};

export default apiClient;
