import axios from 'axios';

// Create custom Axios instance
const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Spring Boot API target
  headers: {
    'Content-Type': 'application/json',
  },
});

// Since we have no actual running backend, we intercept all calls and return mock promises.
// If the backend runs, we can bypass these. For now we run fully client-side.
const mockDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockRequest = async (action, delayMs = 600) => {
  await mockDelay(delayMs);
  return action();
};

export default api;
