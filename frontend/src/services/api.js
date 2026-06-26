import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Flask backend
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // set true later if using cookies
});

export default api;
