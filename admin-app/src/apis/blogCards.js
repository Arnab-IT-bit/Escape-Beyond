import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1"
})
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("adminToken")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})
export const getAllBlogs = () => API.get("/get-blog")
export const createBlog = (formData) => {
    return API.post("/create-blog", formData)
}
export const updateBlog = (id,formData) => {
    return API.put(`/update-blog/${id}`, formData)
}
export const deleteBlog = (id) => {
    return API.delete(`/delete-blog/${id}`)
}
