import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  avatarUrl: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);

  user = signal<User | null>(null);
  loading = signal<boolean>(true);
  isAuthenticated = computed(() => !!this.user());

  constructor() {
    // Mock auto-login from localStorage if present
    const storedUser = localStorage.getItem('auditor_user');
    if (storedUser) {
      try {
        this.user.set(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('auditor_user');
      }
    }
    this.loading.set(false);
  }

  async login(email: string, password?: string): Promise<User> {
    // Simulation of network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Accept any valid-looking credentials for demo
    const name = email.split('@')[0];
    const newUser: User = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: email,
      role: 'Building Code Auditor',
      company: 'Apex Design & Development',
      avatarUrl: null,
    };

    localStorage.setItem('auditor_user', JSON.stringify(newUser));
    this.user.set(newUser);
    return newUser;
  }

  async register(email: string, name: string, password?: string): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newUser: User = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      role: 'Associate Architect',
      company: 'Apex Design & Development',
      avatarUrl: null,
    };

    localStorage.setItem('auditor_user', JSON.stringify(newUser));
    this.user.set(newUser);
    return newUser;
  }

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    localStorage.removeItem('auditor_user');
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  async updateProfile(updatedData: Partial<User>): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const currentUser = this.user();
    if (!currentUser) throw new Error('No user is logged in');
    const updatedUser = { ...currentUser, ...updatedData };
    localStorage.setItem('auditor_user', JSON.stringify(updatedUser));
    this.user.set(updatedUser);
    return updatedUser;
  }

  async changePassword(currentPassword?: string, newPassword?: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return true; // Mock success
  }
}
