import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_HOST,
  headers: { "Content-Type": "application/json" },
});

export const useApi = () => {
  console.log(import.meta.env);
  const get = (url, config = {}) => apiClient.get(url, config);
  const post = (url, body) => apiClient.post(url, body);
  return { get, post };
};
