import React, { useContext, useEffect, useState } from "react";
import { CaptainDataContext } from "../context/captainContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CaptainProtectedWrapper = ({ children }) => {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const { captain, setCaptain } = useContext(CaptainDataContext);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!token) {
            navigate("/captain-login");
            return;
        }

        // Fetch captain profile data
        axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        .then((response) => {
            if (response.status === 200) {
                setCaptain(response.data.captain); // Fix: extract captain from response
                setIsLoading(false);
            }
        })
        .catch((error) => {
            console.error("Error fetching captain data:", error);
            localStorage.removeItem("token");
            navigate("/captain-login");
        });
    }, [token, navigate, setCaptain]);

    useEffect(() => {
        if (captain && captain.isVerified === false) {
            navigate("/captain-login");
        }
    }, [captain, navigate]);

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return (
        <>
            {children}
        </>
    );
};

export default CaptainProtectedWrapper;