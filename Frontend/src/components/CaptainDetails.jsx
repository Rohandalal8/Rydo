import React, {useContext} from "react";
import { CaptainDataContext } from "../context/captainContext";

const CaptainDetails = () => {
    const { captain } = useContext(CaptainDataContext);

    return (
        <div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img className="h-10 w-10 rounded-full object-cover" src="images/person.png" alt="" />
                    <h4 className="text-lg font-medium capitalize">{captain.fullname.firstname + " " + captain.fullname.lastname}</h4>
                </div>
                <div>
                    <h4 className="text-xl font-semibold">&#8377;295.20</h4>
                    <p className="text-sm text-gray-600 -mt-1">Earned</p>
                </div>
            </div>
            <div className="flex mt-5 p-3 bg-gray-200 rounded-xl justify-center items-start gap-4">
                <div className="text-center">
                    <i className="text-2xl mb-2 font-thin ri-timer-2-line"></i>
                    <h5 className="text-lg font-medium">10.2</h5>
                    <p className="text-sm text-gray-600">Hours Online</p>
                </div>
                <div className="text-center">
                    <i className="text-2xl mb-2 font-thin ri-speed-up-line"></i>
                    <h5 className="text-lg font-medium">10.2</h5>
                    <p className="text-sm text-gray-600">Hours Online</p>
                </div>
                <div className="text-center">
                    <i className="text-2xl mb-2 font-thin ri-booklet-line"></i>
                    <h5 className="text-lg font-medium">10.2</h5>
                    <p className="text-sm text-gray-600">Hours Online</p>
                </div>
            </div>
        </div>
    );
};

export default CaptainDetails;
