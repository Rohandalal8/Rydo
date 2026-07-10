import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const logout = async () => {
            const token = localStorage.getItem("token");
            
            if (!token) {
                navigate("/login");
                return;
            }

            try {
                await axios.post(`${import.meta.env.VITE_BASE_URL}/users/logout`, {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
            } catch (error) {
                console.error('Logout error:', error);
            }
            
            // Always remove token and redirect, even if API call fails
            localStorage.removeItem("token");
            navigate("/login");
        };

        logout();
    }, [navigate]);

    return (
        <div>
            Logging out...
        </div>
    );
};

export default UserLogout;