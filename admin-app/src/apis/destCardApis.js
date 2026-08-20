import axios from 'axios'
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1/destCard"
})
// Get request
export const getCards = () => API.get("/");
//  create card
export const addCard = (formData) => {
    return API.post("/",formData);
}
// update card
export const updateCard = (id,formData) => {

    const token = localStorage.getItem("adminToken");
    const response  = API.put(
        `/${id}`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response
}
// delete card
export const deleteCard = (id) => {
    const token = localStorage.getItem("adminToken")
    return API.delete(`/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
}
