import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:5000/api/v1/permissions"
})

export const getPermissions  = async() => {
    const token = localStorage.getItem("adminToken")
    const response = await API.get(
        "/",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data;
}

export const updatePermissions  = async (role, permissions) => {
    const token = localStorage.getItem("adminToken")
    const response = await API.put(
        "/",
        {role, permissions},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return response.data
}