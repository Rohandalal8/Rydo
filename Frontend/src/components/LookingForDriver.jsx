import React from "react";

const LookingForDriver = (props) => {
    return (
        <div>
            <h5 onClick={() =>
                props.setVehicleFound(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold mb-4">Looking for Nearby Driver</h2>

            <div className="flex gap-5 items-center flex-col justify-between">
                <img className="h-24 animate-blink" src="images/car.png" alt="Car" />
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
            </div>
            <style>
                {`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.7; }
                }
                .animate-blink {
                    animation: blink 2s infinite;
                }
                `}
            </style>
        </div>
    )
}

export default LookingForDriver;