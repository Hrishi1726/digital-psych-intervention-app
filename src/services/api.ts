import axios from 'axios';
import { API_BASE_URL } from '../config';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example API call to get resources
export const getResources = async () => {
  try {
    const response = await apiClient.get('/resources');
    return response.data;
  } catch (error) {
    throw new Error('Error fetching resources: ' + error.message);
  }
};

// Example API call to book an appointment
export const bookAppointment = async (appointmentData) => {
  try {
    const response = await apiClient.post('/appointments', appointmentData);
    return response.data;
  } catch (error) {
    throw new Error('Error booking appointment: ' + error.message);
  }
};

// Example API call for AI support
export const getAISupport = async (query) => {
  try {
    const response = await apiClient.post('/ai/support', { query });
    return response.data;
  } catch (error) {
    throw new Error('Error fetching AI support: ' + error.message);
  }
};