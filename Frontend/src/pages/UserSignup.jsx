import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../context/userContext";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const UserSignup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const { user, setUser } = React.useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    const newUser = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password,
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, newUser);

      if (response.status === 201) {
        const data = response.data;
        setUser(data.user);
        localStorage.setItem("token", data.token);
        navigate("/verify");
      } else if (response.status === 400) {
        setError("Email already exists. Please try another one.");
      }
    } catch (error) {
      if (error.response && error.response.data) {
        // Handle express-validator errors
        if (error.response.data.errors && error.response.data.errors.length > 0) {
          setError(error.response.data.errors[0].msg);
        } else if (error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Registration failed. Please try again.");
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    }

    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");

  }

  return (
    <div className="p-7 h-screen flex flex-col justify-between">

      <div>

        <img className="w-16 mb-4" src="images/logo.png" alt="" />

        <form onSubmit={submitHandler}>

          <h3 className="text-base mb-2">What's your name</h3>

          <div className="flex gap-4 mb-5">
            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              type="text"
              placeholder="First Name"
              required
              value={firstName}
              onChange={(e) =>
                setFirstName(e.target.value)
              }
            />

            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) =>
                setLastName(e.target.value)
              }
            />
          </div>

          <h3 className="text-base mb-2">What's your email</h3>

          <input
            className="bg-[#eeeeee] mb-5 border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <h3 className="text-base mb-2">Enter password</h3>

          <div className="relative mb-5">
            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm pr-10 focus:outline-black"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xl text-black"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </button>
          </div>

          {error && <small className="text-red-500">{error}</small>}

          <button className="bg-[#111] text-white font-semibold mb-2 rounded px-4 py-2 border w-full">Create account</button>

        </form>

        <p className="text-center">Already have an account? <Link to="/login" className="text-blue-600">Sign in</Link></p>

      </div>

      <div>
        <p className="text-xs text-gray-500 text-center mt-2">
          By signing up, you agree to our <Link to="/privacy-policy" className="underline text-black">Privacy Policy</Link> and <Link to="/terms" className="underline text-black">Terms of Service</Link>.
        </p>
      </div>
    </div>
  );
};

export default UserSignup;
