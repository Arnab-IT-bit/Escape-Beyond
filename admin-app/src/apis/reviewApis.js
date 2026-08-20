import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1/admin",
})

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("adminToken")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export const getAllReviews = async() => {
    const response = await API.get("/reviews");
    return response.data
}

export const deleteReview = async (reviewId) => {
    
    const response = await API.delete(`/delete-review/${reviewId}`)
    return response
}