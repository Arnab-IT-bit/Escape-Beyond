import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/v1/admin"
});

API.interceptors.request.use((config)=>{

    config.headers.Authorization =
        `Bearer ${localStorage.getItem("adminToken")}`;

    return config;

});

export const getDashboard = async()=>{

    const response = await API.get("/dashboard");

    return response.data;

}