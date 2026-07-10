import React, { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../context/captainContext";

const CaptainVerify = () => {
    const [verificationCode, setVerificationCode] = useState("");
    const [error, setError] = useState("");
    const [timeLeft, setTimeLeft] = useState(60); // 60 seconds timer

    const navigate = useNavigate();
    const { captain, setCaptain } = useContext(CaptainDataContext);

    // Timer effect
    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            // Time expired - redirect to signup
            alert("Verification time expired. Please sign up again.");
            navigate("/captain-signup");
        }
    }, [timeLeft, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();

        const code = {
            verificationCode: verificationCode
        };

        if (verificationCode.length !== 6) {
            alert("Please enter a valid 6-digit code");
            return;
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/verify`, code)

            if (response.status === 200) {
                const data = response.data;
                
                // Update user context with verified user data
                if (data.captain) {
                    setCaptain(data.captain);
                }
                
                // Store token if provided
                if (data.token) {
                    localStorage.setItem("token", data.token);
                }

                navigate("/captain-home");
            }
            setVerificationCode(""); // Clear the input after submission
        } catch (error) {
            if (error.response && error.response.data) {
                // Handle express-validator errors
                if (error.response.data.errors && error.response.data.errors.length > 0) {
                    setError(error.response.data.errors[0].msg);
                } else if (error.response.data.message) {
                    setError(error.response.data.message);
                } else {
                    setError("Verification failed. Please try again.");
                }
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    };

    const handleCodeChange = (e) => {
        const value = e.target.value.replace(/\D/g, ''); // Only allow digits
        if (value.length <= 6) {
            setVerificationCode(value);
        }
    };

    return (
        <div className="p-7 h-screen flex flex-col justify-between">
            <div>
                <img className="w-16 mb-4" src="images/logo.png" alt="Rydo Logo" />

                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-2">Verify Your Email</h2>
                    <p className="text-gray-600 text-sm">
                        We've sent a 6-digit verification code to your email address.
                        Please enter it below to complete your registration.
                    </p>
                    {captain?.email && (
                        <p className="text-gray-800 text-sm font-semibold mt-2">
                            Email: {captain.email}
                        </p>
                    )}
                </div>

                <form onSubmit={submitHandler}>
                    <h3 className="text-base mb-2">Enter Verification Code</h3>

                    <input
                        className="bg-[#eeeeee] mb-3 border rounded px-4 py-3 w-full text-center text-2xl font-bold tracking-widest placeholder:text-base placeholder:font-normal placeholder:tracking-normal focus:outline-black"
                        type="text"
                        placeholder="000000"
                        required
                        value={verificationCode}
                        onChange={handleCodeChange}
                        maxLength="6"
                        pattern="\d{6}"
                    />

                    {/* Timer Display */}
                    <div className="text-center mb-4">
                        <p className={`text-sm font-semibold ${timeLeft <= 10 ? 'text-red-600' : 'text-gray-600'}`}>
                            Time remaining: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </p>

                    </div>

                    {error && <small className="text-red-500">{error}</small>}

                    <button
                        className="bg-[#111] text-white font-semibold mb-4 rounded px-4 py-2 border w-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                        disabled={verificationCode.length !== 6}
                    > Verify
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link to="/captain-signup" className="text-blue-600 text-sm">
                        ← Back to Sign Up
                    </Link>
                </div>
            </div>

            <div>
                <p className="text-xs text-gray-500 text-center mt-2">
                    Having trouble? <Link to="/privacy-policy" className="underline text-black">Contact Support</Link>
                </p>
            </div>
        </div>
    );
};

export default CaptainVerify;
