import React from "react";

const ConfirmedRide = (props) => {
    return (
        <div>
            <h5 onClick={() =>
                props.setConfirmRidePanel(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold mb-4">Confirm ride</h2>

            <div className="flex gap-5 items-center flex-col justify-between">
                <img className="h-24" src="images/car.png" alt="" />
                <div className="w-full">
                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-user-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{props.pickup}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 border-b-2 p-3 border-gray-200">
                        <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className="text-lg font-medium">562/11-A</h3>
                            <p className="text-sm -mt-1 text-gray-600">{props.destination}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-3">
                        <i className="text-lg ri-currency-line"></i>
                        <div>
                            <h3 className="text-lg font-medium">₹{props.fare[props.vehicleType]}</h3>
                            <p className="text-sm -mt-1 text-gray-600">Cash Cash</p>
                        </div>
                    </div>

                </div>
                <button onClick={() => {
                    props.setVehicleFound(true)
                    props.setConfirmRidePanel(false)
                    props.createRide()
                }} className="w-full bg-black text-white py-2 rounded font-semibold">Confirm</button>
            </div>
        </div>
    )
}

export default ConfirmedRide;