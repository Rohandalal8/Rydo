import React from "react";

const LocationSearchPanel = ({ suggestions, setPanelOpen, setVehiclePanel, setPickup, setDestination, activeField }) => {
  
  const handleSuggestionClick = (suggestion) => {
    if (activeField === 'pickup') {
      setPickup(suggestion);
    } else if (activeField === 'destination') {
      setDestination(suggestion);
    }
    // setPanelOpen(false);
    // setVehiclePanel(true);
  };

  return (
    <div className="px-5">
      {suggestions.length > 0 ? (
        suggestions.map((location, idx) => (
          <div 
            key={idx} 
            onClick={() => handleSuggestionClick(location)}
            className="flex items-center justify-start gap-4 my-2 border-2 p-3 rounded-xl border-gray-100 active:border-gray-300 cursor-pointer hover:border-gray-300"
          >
            <h2 className="text-xl">
              <i className="ri-map-pin-fill"></i>
            </h2>
            <h4 className="font-medium">{location}</h4>
          </div>
        ))
      ) : (
        <div className="text-center py-4 text-gray-500">
          <p>Start typing to see suggestions...</p>
        </div>
      )}
    </div>
  );
};

export default LocationSearchPanel;
