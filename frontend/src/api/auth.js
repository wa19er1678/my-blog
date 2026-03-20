import api from './axios';

export const authAPI = {
    // Регистрация
    register: async (username, email, password) => {
        const response = await api.post('/auth/register', { username, email, password });
        return response.data;
    },
    
    // Вход
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },
    
    // Получение профиля
    getProfile: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },
    
    // Обновление профиля
    updateProfile: async (username, email) => {
        const response = await api.put('/auth/me', { username, email });
        return response.data;
    }
};
