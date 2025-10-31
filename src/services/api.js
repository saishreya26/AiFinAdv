import axios from "axios";

// Create Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000",
});

// Add a request interceptor to attach the token dynamically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // get latest token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Content endpoints
export const getContent = (difficulty) => API.get(`/api/modules?difficulty=${difficulty}`);
export const getContentById = (id) => API.get(`/api/modules/${id}`);
export const getUserProgress = () => API.get(`/api/progress`);
export const updateProgress = (completedItem) =>
  API.post("/api/progress/update", { completed: completedItem });

// Quiz endpoints
export const getQuiz = (topicId) => API.get(`/api/quiz/${topicId}`);
export const submitQuiz = (topicId, answers) =>
  API.post(`/api/quiz/${topicId}/submit`, { answers });
