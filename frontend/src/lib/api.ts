import { getAccessToken } from './auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Makes an authenticated API request to the backend
 * @param endpoint The API endpoint to call
 * @param options Request options including method, body, etc.
 * @returns Promise resolving to the API response
 */
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const accessToken = await getAccessToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

/**
 * Makes a GET request to the backend API
 * @param endpoint The API endpoint to call
 * @returns Promise resolving to the API response
 */
export const getApi = async (endpoint: string) => {
  return apiRequest(endpoint, { method: 'GET' });
};

/**
 * Makes a POST request to the backend API
 * @param endpoint The API endpoint to call
 * @param data The data to send in the request body
 * @returns Promise resolving to the API response
 */
export const postApi = async (endpoint: string, data: any) => {
  return apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/**
 * Makes a PUT request to the backend API
 * @param endpoint The API endpoint to call
 * @param data The data to send in the request body
 * @returns Promise resolving to the API response
 */
export const putApi = async (endpoint: string, data: any) => {
  return apiRequest(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

/**
 * Makes a DELETE request to the backend API
 * @param endpoint The API endpoint to call
 * @returns Promise resolving to the API response
 */
export const deleteApi = async (endpoint: string) => {
  return apiRequest(endpoint, { method: 'DELETE' });
};