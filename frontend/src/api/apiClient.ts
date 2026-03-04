import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("Unauthorized. Redirecting to login...");
    }

    if (status === 403) {
      console.warn("Forbidden. You do not have access to this resource.");
    }

    if (status === 500) {
      console.error("Server error. Please try again later.");
    }

    return Promise.reject(error);
  },
);

export default apiClient;
