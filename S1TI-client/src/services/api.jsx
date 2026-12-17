import axios from 'axios';

const rawApiBaseUrl =
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000';

export const API_BASE_URL =
    rawApiBaseUrl.replace(/\/$/, '');

const api = axios.create({
    baseURL: `${API_BASE_URL}/api`,
    headers: {
        Accept: 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token =
            localStorage.getItem('token');

        if (token) {
            config.headers =
                config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Token Sanctum dicabut / tidak valid -> kembali ke halaman login
        if (
            error.response?.status === 401 &&
            !error.config?.url?.includes('/auth/login')
        ) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;
