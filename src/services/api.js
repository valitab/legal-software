import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 45000
});

// interceptor request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    console.log("TOKEN ENVIADO", token);

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// interceptor response
api.interceptors.response.use(
    (response) => response,
    (error) => {

        if (error.response) {
            const status = error.response.status;

            if (status === 401) {
                alert("Sesión expirada");

                localStorage.removeItem("token");
                window.location.href = "/";
            }
        }

        return Promise.reject(error);
    }
);

export default api;