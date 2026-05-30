
import { create } from 'zustand';
import { User } from '../types';
import { authAPI } from '../api/client';

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    loadToken: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: localStorage.getItem('token'),
    isLoading: false,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await authAPI.login({ email, password });
            localStorage.setItem('token', res.data.token);
            set({ user: res.data.user, token: res.data.token, isLoading: false });
        } catch (err: any) {
            set({ error: err.response?.data?.error || 'Login failed', isLoading: false });
        }
    },

    register: async (username, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await authAPI.register({ username, email, password });
            localStorage.setItem('token', res.data.token);
            set({ user: res.data.user, token: res.data.token, isLoading: false });
        } catch (err: any) {
            set({ error: err.response?.data?.error || 'Registration failed', isLoading: false });
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
    },

    loadToken: () => {
        const token = localStorage.getItem('token');
        set({ token });
    },
}));