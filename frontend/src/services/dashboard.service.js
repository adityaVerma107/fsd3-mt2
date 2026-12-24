import { apiRequest } from './api';

export const getDashboardStats = async () => {
  return apiRequest('/dashboard');
};
