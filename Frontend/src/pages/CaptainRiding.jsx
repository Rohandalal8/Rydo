import React, { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import FinishRide from "../components/FinishRide";
import LiveTracking from "../components/LiveTracking";

const CaptainRiding = () => {
  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePanelRef = useRef(null);
  const location = useLocation();
  const rideData = location.state?.ride;

  useGSAP(() => {
    if (finishRidePanel) {
      gsap.to(finishRidePanelRef.current, {
        transform: 'translateY(0)',
      });
    } else {
      gsap.to(finishRidePanelRef.current, {
        transform: 'translateY(100%)',
      });
    }
  }, [finishRidePanel]);

  return (
    <div className="h-screen">
      <div>
        <Link to="/captain-home" className="fixed h-8 w-8 bg-white flex items-center justify-center rounded-full right-3 top-3">
          <i className="text-lg font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <img className="w-16 absolute left-4 top-4" src="images/logo.png" alt="" />

      <div className="h-4/5">
        <LiveTracking />
      </div>

      <div onClick={() =>
        setFinishRidePanel(true)
      } className="h-1/5 px-6">
        <h5 className=" text-center w-full text-2xl cursor-pointer text-gray-500"><i className="ri-arrow-up-wide-line"></i></h5>
        <h4 className="text-lg font-semibold text-center mb-2">{'4 KM Away'}</h4>
        <button className="w-full bg-black text-white py-2 rounded font-semibold">Complete Ride</button>
      </div>

      <div ref={finishRidePanelRef} className="fixed z-10 bottom-0 px-2 pb-4 bg-white w-full translate-y-full">
        <FinishRide 
          ride={rideData} 
          setFinishRidePanel={setFinishRidePanel} 
        />
      </div>
    </div>
  );
};

export default CaptainRiding;
