import axios from 'axios'
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1"
})
//=======================herosection======================
export const getHero = () => API.get("/homePage/get-hero")
export const createHero = (formData) => {
   return API.post("/homePage/create-hero", formData);
}
export const updateHero = (id, formData) => {
    return API.put(`/homePage/update-hero/${id}`, formData);
}
export const deleteHero = (id) => {
    return API.delete(`/homePage/delete-hero/${id}`);
}
// ======================introsection=====================
export const getIntro = () => API.get("/homePage/get-intro");
export const createIntro = (formData) => {
    return API.post("/homePage/create-intro", formData);
}
export const updateIntro = (id, formData) => {
    return API.put(`/homePage/update-intro/${id}`, formData);
}
export const deleteIntro = (id) => {
    return API.delete(`/homePage/delete-intro/${id}`);
}
//===================contact Api===================
export const getContact = () => API.get("/homePage/get-contact");
export const createContact = (formData) => {
    return API.post("/homePage/create-contact", formData)
}
export const updateContact = (id, formData) => {
    return API.put(`/homePage/update-contact/${id}`, formData)
}
export const deleteContact = (id) => {
    return API.delete(`/homePage/delete-contact/${id}`)
}