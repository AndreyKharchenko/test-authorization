import axios from "axios";
import type { AuthResponse } from "../models/response/AuthResponse";

export const API_URL = `http://localhost:5000/api`; 

const $api = axios.create({
    withCredentials: true,
    baseURL: API_URL,
});

$api.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    return config;
})

$api.interceptors.response.use((config) => {
    return config;
}, (async (error) => {
    // Получаем ошибочный запрос, если мы не авторизованы, то получаем новый access token и сохраняем его
    // Потом выполняем уже новый запрос
    const originalRequest = error.config;
    if (error.response.status === 401 && error.config && !error.config._isRetry) {
        originalRequest._isRetry = true;
        try {
            const response = await axios.get<AuthResponse>(`${API_URL}/refresh`, { withCredentials: true });
            localStorage.setItem('token', response.data.accessToken);
            return await $api.request(originalRequest)
        } catch (error) {
            console.log('ПОЛЬЗОВАТЕЛЬ НЕ АВТОРИЗОВАН');
        }
    }

    // Пробрасываем ошибку дальше, если не смогли обработать (если она не 401 была)
    throw error;
}))

export default $api;