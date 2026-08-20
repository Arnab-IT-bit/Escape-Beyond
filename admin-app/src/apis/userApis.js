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

const getConfig = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
    },
});


export const getAllUsers = async() => {
    const response = await API.get("/users");
    return response.data
}
export const updateRoles = async (id, role) => {
    const token = localStorage.getItem("adminToken")
    const response = await API.put(
        `http://localhost:5000/api/v1/auth/${id}/role`,
        { role },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// block and unblock user
export const toggleBlockUser = async (id) => {
    console.log("Calling:", `${API.defaults.baseURL}/toggle-user-block/${id}`);
    const response = await API.put(`/toggle-user-block/${id}`);
    return response
}
export const getSingleUser = async (id) => {
    return API.get(`/user/${id}`);
};

export const deleteUser = async (id) => {
    return API.delete(`/user-delete/${id}`);
}