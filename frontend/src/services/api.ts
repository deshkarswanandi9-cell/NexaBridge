import axios from 'axios';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
      toast.error('Session expired. Please sign in again.');
    } else if (!err.response) {
      toast.error('Network Error: Unable to connect to the backend server.', {
        id: 'network-error', // Prevent multiple toasts
      });
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  refresh: (token: string) => api.post('/auth/refresh', { token }),
};

// Users
export const usersApi = {
  getProfile: (id: string) => api.get(`/users/${id}`),
  updateProfile: (id: string, data: any) => api.put(`/users/${id}`, data),
  addSkill: (id: string, data: any) => api.post(`/users/${id}/skills`, data),
  removeSkill: (id: string, skillId: string) => api.delete(`/users/${id}/skills/${skillId}`),
  searchUsers: (params: any) => api.get('/users/search', { params }),
};

// Problems
export const problemsApi = {
  getAll: (params?: any) => api.get('/problems', { params }),
  getOne: (id: string) => api.get(`/problems/${id}`),
  create: (data: any) => api.post('/problems', data),
  update: (id: string, data: any) => api.put(`/problems/${id}`, data),
  apply: (id: string, data: any) => api.post(`/problems/${id}/apply`, data),
};

// Matchmaking
export const matchmakingApi = {
  suggest: (problem_id: string) => api.post('/matchmaking/suggest', { problem_id }),
  formTeam: (data: any) => api.post('/matchmaking/form-team', data),
  skillGap: (userId: string, problemId: string) => api.get(`/matchmaking/skill-gap/${userId}/${problemId}`),
};

// Teams
export const teamsApi = {
  getTeam: (id: string) => api.get(`/teams/${id}`),
  invite: (id: string, userId: string) => api.post(`/teams/${id}/invite`, { user_id: userId }),
  updateMember: (teamId: string, userId: string, data: any) => api.put(`/teams/${teamId}/members/${userId}`, data),
  getMessages: (teamId: string, page?: number) => api.get(`/teams/messages/${teamId}`, { params: { page } }),
  getTasks: (projectId: string) => api.get(`/teams/tasks/${projectId}`),
  createTask: (data: any) => api.post('/teams/tasks', data),
  updateTask: (id: string, data: any) => api.put(`/teams/tasks/${id}`, data),
  createProject: (data: any) => api.post('/teams/projects', data),
  getProject: (teamId: string) => api.get(`/teams/projects/${teamId}`),
};

// Notifications
export const notificationsApi = {
  getAll: (userId: string) => api.get('/notifications', { params: { userId } }),
  markRead: (id: string) => api.put(`/notifications/${id}/read`),
};

// Leaderboard
export const leaderboardApi = {
  get: (params?: any) => api.get('/leaderboard', { params }),
};

// Stats
export const statsApi = {
  getAdmin: () => api.get('/stats/admin'),
  getOrg: (orgId: string) => api.get(`/stats/org/${orgId}`),
  getOverview: () => api.get('/stats/overview'),
};

// Hackathons
export const hackathonsApi = {
  getAll: () => api.get('/hackathons'),
  getOne: (id: string) => api.get(`/hackathons/${id}`),
};

export default api;
