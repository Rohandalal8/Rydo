import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../context/captainContext.jsx";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { captain, setCaptain } = React.useContext(CaptainDataContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    const captainData = {
      email: email,
      password: password,
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`, captainData);
      if (response.status === 200) {
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem("token", data.token);
        navigate("/captain-home");
      }
    } catch (error) {
      if (error.response && error.response.data) {
        // Handle express-validator errors
        if (error.response.data.errors && error.response.data.errors.length > 0) {
          setError(error.response.data.errors[0].msg);
        } else if (error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Login failed. Please try again.");
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    }

    setEmail("");
    setPassword("");
  };
  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img className="w-16 mb-4" src="images/logo.png" alt="Rydo Logo" />
        <form onSubmit={submitHandler}>
          <h3 className="text-base mb-2">What's your email?</h3>
          <input
            className="bg-[#eeeeee] mb-5 rounded border px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <h3 className="text-base mb-2">Enter your password</h3>
          <div className="relative mb-5">
            <input
              className="bg-[#eeeeee] rounded border px-4 py-2 w-full text-base placeholder:text-sm pr-10 focus:outline-black"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xl text-black cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </button>
          </div>
          {error && <small className="text-red-500">{error}</small>}
          <button className="bg-[#111] text-white font-semibold mb-2 rounded px-4 py-2 border w-full">
            Login
          </button>
        </form>
        <p className="text-center">
          Want to join a fleet?{" "}
          <Link to="/captain-signup" className="text-blue-600">
            Register as a captain
          </Link>
        </p>
      </div>
      <div>
        <Link
          to="/login"
          className="bg-[#708090] flex items-center justify-center text-white font-semibold mb-5 rounded px-4 py-2 border w-full"
        >
          Sign in as User
        </Link>
      </div>
    </div>
  );
};

export default CaptainLogin;
