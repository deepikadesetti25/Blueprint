import { mockRequest } from './api';

export const authService = {
  login: async (email, password) => {
    return mockRequest(() => {
      const name = email.split('@')[0];
      return {
        user: {
          id: 'usr-1',
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email,
          role: 'Lead Architect',
          company: 'Apex Design & Development'
        },
        token: 'mock-jwt-token-xyz'
      };
    }, 800);
  },

  register: async (email, name, password) => {
    return mockRequest(() => {
      return {
        user: {
          id: 'usr-2',
          name,
          email,
          role: 'Junior Architect',
          company: 'Apex Design & Development'
        },
        token: 'mock-jwt-token-abc'
      };
    }, 800);
  },

  getCurrentUser: async () => {
    return mockRequest(() => {
      const user = localStorage.getItem('auditor_user');
      return user ? JSON.parse(user) : null;
    }, 300);
  }
};

export default authService;
