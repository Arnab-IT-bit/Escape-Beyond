import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1/booking",
})

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("adminToken")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export const getAllBookings = async() => {
    const response = await API.get("/admin/all");
    return response.data
}