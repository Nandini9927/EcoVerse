import { useContext, useState } from "react";
import { EcoContext } from "../context/EcoContext";
import { CheckCircle2, Clock } from "lucide-react";
import SuccessPopup from "./SuccessPopup";

function TodayChallenge() {
  const { completeChallenge, completed } = useContext(EcoContext);

  const [showPopup, setShowPopup] = useState(false);

  const handleComplete = () => {
    if (completed) return;

    completeChallenge();
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <>
      <div className="bg-white rounded-3xl shadow-lg p-8">

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            Today's Challenge 🌱
          </h2>

          <Clock className="text-green-600" />

        </div>

        <h3 className="text-xl font-semibold mt-6">
          Use Public Transport
        </h3>

        <p className="text-gray-500 mt-3">
          Travel using bus, metro or carpool today to reduce your carbon footprint.
        </p>

        <div className="mt-8 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-3 rounded-full transition-all duration-700 ${
              completed ? "w-full bg-green-600" : "w-3/4 bg-green-600"
            }`}
          ></div>
        </div>

        <button
          onClick={handleComplete}
          disabled={completed}
          className={`mt-8 w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 ${
            completed
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 hover:scale-105"
          }`}
        >
          <CheckCircle2 className="inline mr-2" size={18} />

          {completed
            ? "Challenge Completed ✅"
            : "Mark as Completed"}
        </button>

      </div>

      <SuccessPopup show={showPopup} />
    </>
  );
}

export default TodayChallenge;