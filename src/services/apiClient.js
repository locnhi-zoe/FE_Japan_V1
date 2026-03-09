import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://japanese-listening-learning-app-be.onrender.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use((config) => {
    const adminToken = sessionStorage.getItem('adminToken');
    const token = localStorage.getItem('token');

    // Ưu tiên dùng adminToken, nếu không có thì dùng token của học viên
    const activeToken = adminToken || token;

    if (activeToken) {
        config.headers.Authorization = `Bearer ${activeToken}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default apiClient;
