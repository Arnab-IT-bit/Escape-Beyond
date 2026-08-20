import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const API_URL = process.env.REACT_APP_API_URL;
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    const fetchUser = async() => {
        const token = localStorage.getItem("token");

        if(!token){
            setLoading(false)
            return;
        }
        try {
            const res = await axios.get(
                `${API_URL}/api/v1/users/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setUser(res.data.user);

        } catch (error) {
            console.log(error);
            if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
            setUser(null);
        }
        finally{
            setLoading(false)
        }
    }
    // useEffect(() => {
    //     fetchUser();
    // }, []);

    const login  = (token) => {
        localStorage.setItem("token", token);
        fetchUser();
    }

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user, loading, isAuthenticated : !!user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)