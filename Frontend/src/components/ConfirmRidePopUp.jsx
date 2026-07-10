import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ConfirmRidePopUp = (props) => {
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();

    const handleCodeChange = (e) => {
        const value = e.target.value.replace(/\D/g, ''); // Only allow digits
        if (value.length <= 4) {
            setOtp(value);
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/start-ride`, {
            params: {
                rideId: props.ride._id,
                otp: otp
            },
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })

        if (response.status === 200) {
            props.setConfirmRidePopupPanel(false)
            props.setRidePopupPanel(false)
            navigate('/captain-riding', { state: { ride: props.ride } })
        }
    };
    return (
        <div>
            <h2 className="text-xl font-semibold my-4">Confirm this ride to Start</h2>

            <div className="flex items-center justify-between border border-3 border-blue-100 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                    <img className="h-10 w-10 rounded-full object-cover" src="images/user.png" alt="" />
                    <h2 className="text-lg font-medium">{props.ride?.user.fullname.firstname}</h2>
                </div>
                <h5 className="text-lg font-semibold">2.2KM</h5>
            </div>

            <div className="flex gap-5 items-center flex-col justify-between">
                <div className="w-full">
                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-user-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{props.ride?.pickup}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{props.ride?.destination}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-3">
                        <i className="text-lg ri-currency-line"></i>
                        <div>
                            <h3 className="text-lg font-medium">₹{props.ride?.fare}</h3>
                            <p className="text-sm -mt-1 text-gray-600">Cash Cash</p>
                        </div>
                    </div>

                </div>
                <div>
                    <form onSubmit={submitHandler}>
                        <input className="bg-[#eeeeee] mb-3 border rounded px-4 py-3 w-full text-center text-2xl font-bold tracking-widest placeholder:text-base placeholder:font-normal placeholder:tracking-normal focus:outline-black"
                            type="text"

                            placeholder="Enter otp"
                            required
                            value={otp}
                            onChange={handleCodeChange}
                            maxLength="4" />
                        <div className="flex w-full gap-3">
                            <button onClick={() => {
                                props.setConfirmRidePopUpPanel(false)
                                props.setRidePopupPanel(false)
                            }} className="w-full bg-gray-500 text-white py-2 rounded font-semibold">Cancel</button>
                            <button disabled={otp.length !== 4} className="w-full bg-black text-center text-white py-2 rounded font-semibold disabled:opacity-20 disabled:cursor-not-allowed">Confirm</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ConfirmRidePopUp;
