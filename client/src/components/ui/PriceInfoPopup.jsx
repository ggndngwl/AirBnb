import { useState, useEffect } from "react";

function PriceInfoPopup({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative bg-white p-6 rounded-xl shadow-xl max-w-sm w-full text-center">
        {/* Close (X) icon */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="flex justify-center mb-4">
          <div className="bg-pink-500 rounded-full p-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M3 3l18 18M9 9l6 6M13 13l4 4"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-2">
          Now you'll see one price for your trip
        </h2>
        <p className="text-sm text-gray-600 mb-4">All fees included.</p>

        <button
          onClick={onClose}
          className="bg-black text-white px-4 py-2 rounded-full"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

export default function IndexPage() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("hasSeenPricePopup");
    if (!hasSeenPopup) {
      setShowPopup(true);
      sessionStorage.setItem("hasSeenPricePopup", "true");
    }
  }, []);

  return (
    <div>
      {showPopup && <PriceInfoPopup onClose={() => setShowPopup(false)} />}
      
    </div>
  );
}