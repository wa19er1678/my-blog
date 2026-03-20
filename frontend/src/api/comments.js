import api from './axios';

export const commentsAPI = {
    // Получение всех комментариев для поста
    getByPostId: async (postId) => {
        const response = await api.get(`/posts/${postId}/comments`);
        return response.data;
    },
    
    // Получение комментария по ID
    getById: async (postId, commentId) => {
        const response = await api.get(`/posts/${postId}/comments/${commentId}`);
        return response.data;
    },
    
    // Создание комментария
    create: async (postId, content) => {
        const response = await api.post(`/posts/${postId}/comments`, { content });
        return response.data;
    },
    
    // Обновление комментария
    update: async (postId, commentId, content) => {
        const response = await api.put(`/posts/${postId}/comments/${commentId}`, { content });
        return response.data;
    },
    
    // Удаление комментария
    delete: async (postId, commentId) => {
        const response = await api.delete(`/posts/${postId}/comments/${commentId}`);
        return response.data;
    }
};
