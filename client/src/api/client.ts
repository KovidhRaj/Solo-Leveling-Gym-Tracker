import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

// Attach token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 errors (expired token)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// ─── Auth ───
export const authAPI = {
    register: (data: { username: string; email: string; password: string }) =>
        api.post('/auth/register', data),
    login: (data: { email: string; password: string }) =>
        api.post('/auth/login', data),
};

// ─── Exercises ───
export const exerciseAPI = {
    getAll: () => api.get('/exercises'),
    getById: (id: string) => api.get(`/exercises/${id}`),
};

// ─── Workouts ───
export const workoutAPI = {
    create: () => api.post('/workouts'),
    getAll: () => api.get('/workouts'),
    getById: (id: string) => api.get(`/workouts/${id}`),
    addExercise: (workoutId: string, data: { exercise_id: string; order: number }) =>
        api.post(`/workouts/${workoutId}/exercises`, data),
    addSet: (workoutExerciseId: string, data: { set_number: number; weight_kg: number; reps: number; rpe: number }) =>
        api.post(`/workouts/${workoutExerciseId}/sets`, data),
};

// ─── Quests ───
export const questAPI = {
    getDaily: () => api.get('/quests/daily'),
    generate: () => api.post('/quests/generate'),
    updateProgress: (id: string, current_value: number) =>
        api.patch(`/quests/${id}/progress`, { current_value }),
};

// ─── Stats ───
export const statsAPI = {
    get: () => api.get('/stats'),
    update: (data: { strength?: number; endurance?: number; agility?: number; vitality?: number }) =>
        api.patch('/stats/update', data),
};

// ─── Body Map ───
export const bodymapAPI = {
    getStatus: () => api.get('/bodymap/status'),
};
// ─── User Profile ───
export const userAPI = {
    getProfile: () => api.get('/user/profile'),
    updateProfile: (data: { bio: string }) => api.patch('/user/profile', data),
    uploadAvatar: (file: File) => {
        const formData = new FormData();
        formData.append('avatar', file);
        return api.post('/user/avatar', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },
};

export default api;