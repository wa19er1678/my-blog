import api from './axios';

export const postsAPI = {
    // Получение всех постов
    getAll: async (page = 1, limit = 10, search = '', tag = '') => {
        const response = await api.get('/posts', {
            params: { page, limit, search, tag }
        });
        return response.data;
    },
    
    // Получение поста по ID
    getById: async (id) => {
        const response = await api.get(`/posts/${id}`);
        return response.data;
    },
    
    // Создание поста
    create: async (title, content, tags) => {
        const response = await api.post('/posts', { title, content, tags });
        return response.data;
    },
    
    // Обновление поста
    update: async (id, title, content, tags) => {
        const response = await api.put(`/posts/${id}`, { title, content, tags });
        return response.data;
    },
    
    // Удаление поста
    delete: async (id) => {
        const response = await api.delete(`/posts/${id}`);
        return response.data;
    },
    
    // Добавление лайка
    addLike: async (id) => {
        const response = await api.post(`/posts/${id}/like`);
        return response.data;
    },
    
    // Удаление лайка
    removeLike: async (id) => {
        const response = await api.delete(`/posts/${id}/like`);
        return response.data;
    }
};
