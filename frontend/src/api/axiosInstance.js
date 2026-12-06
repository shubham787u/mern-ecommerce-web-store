import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_BASEURL || "http://localhost:4600/api/v1",
  timeout: 5000,
  withCredentials: true,
});

export default api;
