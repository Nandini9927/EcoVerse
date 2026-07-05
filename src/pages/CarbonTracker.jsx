import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

function CarbonTracker() {
  const [travel, setTravel] = useState("");
  const [electricity, setElectricity] = useState("");
  const [food, setFood] = useState("vegetarian");
  const [result, setResult] = useState(null);

  const calculateCarbon = () => {
    const travelEmission = Number(travel) * 0.21;
    const electricityEmission = Number(electricity) * 0.45;

    const foodEmission =
      food === "vegan"
        ? 1
        : food === "vegetarian"
        ? 2
        : 5;

    const total =
      travelEmission +
      electricityEmission +
      foodEmission;

    setResult(total.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-green-50 flex">

      <Sidebar />

      <main className="flex-1 p-8">

        <TopBar />

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h1 className="text-4xl font-bold text-green-700">
            🌍 Carbon Footprint Calculator
          </h1>

          <p className="text-gray-500 mt-2">
            Calculate your estimated daily carbon footprint and receive personalized sustainability tips.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>
              <label className="font-semibold">
                🚗 Daily Travel (km)
              </label>

              <input
                type="number"
                value={travel}
                onChange={(e) => setTravel(e.target.value)}
                placeholder="Example: 20"
                className="w-full mt-2 border rounded-xl p-4"
              />
            </div>

            <div>
              <label className="font-semibold">
                ⚡ Electricity Usage (kWh)
              </label>

              <input
                type="number"
                value={electricity}
                onChange={(e) => setElectricity(e.target.value)}
                placeholder="Example: 8"
                className="w-full mt-2 border rounded-xl p-4"
              />
            </div>

          </div>

          <div className="mt-6">

            <label className="font-semibold">
              🥗 Food Preference
            </label>

            <select
              value={food}
              onChange={(e) => setFood(e.target.value)}
              className="w-full mt-2 border rounded-xl p-4"
            >
              <option value="vegan">Vegan</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="nonveg">Non-Vegetarian</option>
            </select>

          </div>

          <button
            onClick={calculateCarbon}
            className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold transition"
          >
            Calculate Carbon Footprint
          </button>

          {result && (

            <div className="bg-green-100 rounded-3xl p-8 mt-8">

              <h2 className="text-3xl font-bold text-green-700">
                🌍 Carbon Report
              </h2>

              <p className="text-5xl font-extrabold mt-6">
                {result} kg CO₂/day
              </p>

              <div className="mt-8">

                <div className="flex justify-between mb-2">
                  <span>Carbon Level</span>
                  <span>{result} kg</span>
                </div>

                <div className="w-full h-4 bg-gray-300 rounded-full">

                  <div
                    style={{
                      width: `${Math.min(Number(result) * 10, 100)}%`,
                    }}
                    className={`h-4 rounded-full ${
                      Number(result) < 5
                        ? "bg-green-500"
                        : Number(result) < 10
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  />

                </div>

              </div>

              <div className="mt-8">

                {Number(result) < 5 && (
                  <div className="bg-green-200 rounded-2xl p-5">
                    🌿 Excellent! Your carbon footprint is low. Keep up the great sustainable habits.
                  </div>
                )}

                {Number(result) >= 5 && Number(result) < 10 && (
                  <div className="bg-yellow-200 rounded-2xl p-5">
                    ⚠️ Moderate impact. Consider reducing electricity usage and using public transport more often.
                  </div>
                )}

                {Number(result) >= 10 && (
                  <div className="bg-red-200 rounded-2xl p-5">
                    🚨 High carbon footprint detected. Try reducing travel emissions and conserving energy.
                  </div>
                )}

              </div>

              <div className="mt-8 bg-white rounded-2xl p-6 shadow">

                <h3 className="text-xl font-bold">
                  💡 Personalized Eco Tip
                </h3>

                <p className="mt-4 text-gray-600">

                  {food === "vegan" &&
                    "Amazing! Your diet already helps the environment. Continue using bicycles or public transport to reduce emissions even further."}

                  {food === "vegetarian" &&
                    "Great choice! Try switching to LED bulbs and walking short distances whenever possible."}

                  {food === "nonveg" &&
                    "Reducing meat consumption a few days every week can significantly lower your carbon footprint."}

                </p>

              </div>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default CarbonTracker;