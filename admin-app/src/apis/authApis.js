import { getConfig } from "@testing-library/dom";
import axios from "axios";
const API =  axios.create({
    baseURL: "http://localhost:5000/api/v1/auth"
})

export const adminLogin = async (loginData) => {

    const response = await API.post("/admin/login", loginData)
    
    return response.data
}

