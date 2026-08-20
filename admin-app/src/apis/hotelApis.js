import axios from "axios";

const API = axios.create({
    baseURL : "http://localhost:5000/api/v1"
})

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("adminToken")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export const getAllHotels = () => API.get("/get-all-hotels");
export const createHotel = (formData) => {
    return API.post("/create-hotel", formData)
}

export const updateHotel = async(id,formData) => {
    const token = localStorage.getItem("adminToken")
    return await axios.put(
            `http://localhost:5000/api/v1/update-hotel/${id}`,
            formData,
            {
                headers:{
                    Authorization: `Bearer ${token}`,
                    "Content-Type":
                    "multipart/form-data"
                }
            }
        )
}
export const deleteHotel = (id) => {
    return API.delete(`/delete-hotel/${id}`);
}

export const getHotelByID = (id) => {
    return API.get(`/get-hotel/${id}`)
}