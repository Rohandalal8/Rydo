import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FinishRide = (props) => {
    const navigate = useNavigate();

    async function endRide() {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/rides/end-ride`, {
            rideId: props.rideId,
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })
        if (response.status === 200) {
            navigate("/captain-home");
        }
    }

    return (
        <div>
            <h5 onClick={() =>
                props.setFinishRidePanel(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold my-4">Finish this ride</h2>

            <div className="flex items-center justify-between bg-blue-100 p-3 rounded-lg">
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
                <button onClick={endRide} className="w-full bg-black text-center text-white py-2 rounded font-semibold">Finish Ride</button>
            </div>
        </div>
    );
};

export default FinishRide;
