import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CaptainDataContext } from "../context/captainContext.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const CaptainSignup = () => {

  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const { captain, setCaptain } = React.useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    const captainData = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password,
      vehicleType: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        type: vehicleType
      }
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`, captainData);
      
      if (response.status === 201) {
        const data = response.data;
        setCaptain(data.captain);
        localStorage.setItem("token", data.token);
        navigate("/captain-verify");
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
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleCapacity("");
    setVehicleType("");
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
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xl text-black cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </button>
          </div>

          <h3 className="text-base mb-2">Vehicle Information</h3>

          <div className="flex gap-4 mb-5">
            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              type="text"
              placeholder="Vehicle Color"
              required
              value={vehicleColor}
              onChange={(e) => setVehicleColor(e.target.value)}
            />

            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              type="text"
              placeholder="Vehicle Number"
              required
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
            />
          </div>

          <div className="flex gap-4 mb-5">
            <input
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              type="number"
              min="1"
              placeholder="Vehicle Capacity"
              required
              value={vehicleCapacity}
              onChange={(e) => setVehicleCapacity(e.target.value)}
            />

            <select
              className="bg-[#eeeeee] border rounded px-4 py-2 w-full text-base placeholder:text-sm focus:outline-black"
              required
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="" disabled>
                Select Vehicle Type
              </option>
              <option value="car">Car</option>
              <option value="auto">Auto</option>
              <option value="bike">Bike</option>
            </select>
          </div>

          {error && <small className="text-red-500">{error}</small>}

          <button className="bg-[#111] text-white font-semibold mb-2 rounded px-4 py-2 border w-full">Create Captain account</button>

        </form>

        <p className="text-center">Already have an account? <Link to="/captain-login" className="text-blue-600">Sign in</Link></p>

      </div>

      <div>
        <p className="text-xs text-gray-500 text-center mt-2">
          By signing up, you agree to our <Link to="/privacy-policy" className="underline text-black">Privacy Policy</Link> and <Link to="/terms" className="underline text-black">Terms of Service</Link>.
        </p>
      </div>
    </div>
  );
};

export default CaptainSignup;
