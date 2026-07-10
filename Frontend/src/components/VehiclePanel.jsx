import React from "react";

const VehiclePanel = (props) => {
    return (
        <>
            <h5 onClick={() =>
              props.setVehiclePanel(false)
            } className=" text-center w-full text-2xl cursor-pointer text-gray-300"><i className="ri-arrow-down-wide-line"></i></h5>
            <h2 className="text-xl font-semibold mb-4">Choose your ride</h2>
            <div onClick={() =>{
              props.selectVehicle("car");
              props.setConfirmRidePanel(true);
            }} className="flex items-center justify-between mb-2 bg-gray-200 p-3 rounded-lg active:bg-gray-300">
              <img className="h-12" src="images/car.png" alt="" />
              <div className="w-[75%] flex items-center justify-between">
                <div className="w-2/3">
                  <h4 className="font-medium text-base">RydGo <span><i className="ri-user-3-fill"></i>4</span></h4>
                  <h5 className="text-sm">2 mins away</h5>
                  <p className="text-xs text-gray-500">Affordable, compact rides</p>
                </div>
                <h2 className="font-semibold text-lg">₹{props.fare.car}</h2>
              </div>
            </div>

            <div onClick={() =>{
              props.selectVehicle("bike");
              props.setConfirmRidePanel(true);
            }} className="flex items-center justify-between mb-2 bg-gray-200 p-3 rounded-lg active:bg-gray-300">
              <img className="h-12" src="images/bike.png" alt="" />
              <div className="w-[75%] flex items-center justify-between">
                <div className="w-2/3">
                  <h4 className="font-medium text-base">Moto <span><i className="ri-user-3-fill"></i>1</span></h4>
                  <h5 className="text-sm">2 mins away</h5>
                  <p className="text-xs text-gray-500">Affordable, bike rides</p>
                </div>
                <h2 className="font-semibold text-lg">₹{props.fare.bike}</h2>
              </div>
            </div>

            <div onClick={() =>{
              props.selectVehicle("auto");
              props.setConfirmRidePanel(true);
            }} className="flex items-center justify-between mb-2 bg-gray-200 p-3 rounded-lg active:bg-gray-300">
              <img className="h-12" src="images/auto.png" alt="" />
              <div className="w-[75%] flex items-center justify-between">
                <div className="w-2/3">
                  <h4 className="font-medium text-base">Auto <span><i className="ri-user-3-fill"></i>3</span></h4>
                  <h5 className="text-sm">2 mins away</h5>
                  <p className="text-xs text-gray-500">Affordable, auto rides</p>
                </div>
                <h2 className="font-semibold text-lg">₹{props.fare.auto}</h2>
              </div>
            </div>
        </>
    )
}

export default VehiclePanel;