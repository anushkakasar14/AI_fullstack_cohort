import axios from "axios";

// One shared Axios instance for all student API requests.
const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
