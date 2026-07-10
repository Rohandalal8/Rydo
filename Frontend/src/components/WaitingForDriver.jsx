import React from "react";

const WaitingForDriver = (props) => {
    return (
        <div>
            <h5 onClick={() =>
                props.setWaitingForDriver(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold mb-4">Meet at the pickup point</h2>

            <div className="flex items-center justify-between">
                <img className="h-10 w-10 rounded-full object-cover" src="images/person.png" alt="Person" />
                <div className="text-right">
                    <h2 className=" font-medium">{props.ride?.captain.fullname.firstname}</h2>
                    <h4 className="text-xl font-semibold -mt-1 -mb-1">{props.ride?.captain.vehicle.plate}</h4>
                    <p className="text-sm text-gray-600">Swift Dzire</p>
                    <h1 className="text-lg font-medium">{props.ride?.otp}</h1>
                </div>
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
            </div>
        </div>
    );
};

export default WaitingForDriver;
