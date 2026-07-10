import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useContext } from "react";
import { SocketContext } from "../context/SocketContext";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../components/LiveTracking";

const Riding = () => {
    const location = useLocation()
    const { ride } = location.state || {} // Retrieve ride data
    const { socket } = useContext(SocketContext)
    const navigate = useNavigate()

    socket.on("ride-ended", () => {
        navigate('/home')
    })

  return (
    <div className="h-screen">
        <Link to="/home" className="fixed h-8 w-8 bg-white flex items-center justify-center rounded-full right-3 top-3">
            <i className="text-lg font-medium ri-home-5-line"></i>
        </Link>
      <img className="w-16 absolute left-4 top-4" src="images/logo.png" alt="" />

      <div className="h-1/2">
        <LiveTracking />
      </div>

      <div className="h-1/2 p-2">
                  <div className="flex items-center justify-between">
                <img className="h-12" src="images/car.png" alt="Car" />
                <div className="text-right">
                    <h2 className=" font-medium">{ride?.captain.fullname.firstname}</h2>
                    <h4 className="text-xl font-semibold -mt-1 -mb-1">{ride?.captain.vehicle.plate}</h4>
                    <p className="text-sm text-gray-600">Swift Dzire</p>
                </div>
            </div>

            <div className="flex gap-5 items-center flex-col justify-between">
                <div className="w-full">
                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-user-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{ride?.pickup}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{ride?.destination}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-3">
                        <i className="text-lg ri-currency-line"></i>
                        <div>
                            <h3 className="text-lg font-medium">₹{ride?.fare}</h3>
                            <p className="text-sm -mt-1 text-gray-600">Cash Cash</p>
                        </div>
                    </div>

                </div>
            </div>
        <button className="w-full bg-black text-white py-2 rounded font-semibold">Make a payment</button>
      </div>
    </div>
  );
};

export default Riding;
