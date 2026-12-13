import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const API = axios.create({
    baseURL: `${backendUrl.replace(/\/+$/, "")}/api`,
    withCredentials: true,
});

export const sendMessage = (trimmedInput) => {
    return API.post("/chat", { message: trimmedInput });
};
