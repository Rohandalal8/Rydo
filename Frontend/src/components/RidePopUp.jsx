import React from "react";

const RidePopUp = (props) => {
    return (
        <div>
            <h5 onClick={() =>
                props.setRidePopUpPanel(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold mb-4">New Ride Available!</h2>

            <div className="flex items-center justify-between bg-blue-100 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                    <img className="h-10 w-10 rounded-full object-cover" src="images/user.png" alt="" />
                    <h2 className="text-lg font-medium">{props.ride?.user.fullname.firstname + " " + props.ride?.user.fullname.lastname}</h2>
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
                            <h3 className="text-lg font-medium">₹{props.ride?.fare}s</h3>
                            <p className="text-sm -mt-1 text-gray-600">Cash Cash</p>
                        </div>
                    </div>

                </div>
                <div className="flex w-full gap-3">
                    <button onClick={() => {
                        props.setRidePopUpPanel(false);
                    }} className="w-full bg-gray-500 text-white py-2 rounded font-semibold">Ignore</button>
                    <button onClick={() => {
                        props.setConfirmRidePopUpPanel(true)
                        props.confirmRide()
                    }} className="w-full bg-black text-white py-2 rounded font-semibold">Accept</button>
                </div>
            </div>
        </div>
    );
};

export default RidePopUp;
