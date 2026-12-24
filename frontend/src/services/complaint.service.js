import { apiRequest } from './api';

export const getAllComplaints = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.search && filters.search.trim()) {
    params.set('search', filters.search.trim());
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.set('status', filters.status);
  }

  const query = params.toString();
  return apiRequest(`/complaints${query ? `?${query}` : ''}`);
};

export const getComplaintById = async (id) => {
  return apiRequest(`/complaints/${id}`);
};

export const createComplaint = async (data) => {
  return apiRequest('/complaints', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const updateComplaint = async (id, data) => {
  return apiRequest(`/complaints/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const deleteComplaint = async (id) => {
  return apiRequest(`/complaints/${id}`, {
    method: 'DELETE',
  });
};
