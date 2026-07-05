import { useState } from "react";
import { CheckCircle2, Coins, Target } from "lucide-react";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

function Challenges() {
  const [challenges, setChallenges] = useState([
    {
      title: "Carry a Reusable Water Bottle",
      difficulty: "Easy",
      reward: 20,
      progress: 100,
      done: false,
    },
    {
      title: "Use Public Transport Today",
      difficulty: "Medium",
      reward: 40,
      progress: 75,
      done: false,
    },
    {
      title: "Plant One Tree",
      difficulty: "Hard",
      reward: 80,
      progress: 20,
      done: false,
    },
    {
      title: "Switch Off Lights for 2 Hours",
      difficulty: "Easy",
      reward: 25,
      progress: 90,
      done: false,
    },
    {
      title: "Recycle Plastic Waste",
      difficulty: "Medium",
      reward: 35,
      progress: 45,
      done: false,
    },
    {
      title: "Avoid Plastic Bags",
      difficulty: "Easy",
      reward: 15,
      progress: 100,
      done: false,
    },
    {
      title: "Cycle Instead of Driving",
      difficulty: "Hard",
      reward: 70,
      progress: 30,
      done: false,
    },
    {
      title: "Save 20 Litres of Water",
      difficulty: "Medium",
      reward: 45,
      progress: 60,
      done: false,
    },
  ]);

  const toggleTask = (index) => {
    const updated = [...challenges];
    updated[index].done = !updated[index].done;
    setChallenges(updated);
  };

  const completed = challenges.filter((c) => c.done).length;

  return (
    <div className="min-h-screen bg-green-50 flex">
      <Sidebar />

      <main className="flex-1 p-8">

        <TopBar />

        <h1 className="text-4xl font-bold text-green-700 mt-6">
          🌱 Eco Challenges
        </h1>

        <p className="text-gray-500 mt-2">
          Complete eco-friendly tasks and earn rewards.
        </p>

        {/* Progress */}

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

          <div className="flex justify-between mb-3">

            <span className="font-semibold">
              Challenge Progress
            </span>

            <span>
              {completed}/{challenges.length}
            </span>

          </div>

          <div className="h-4 bg-gray-200 rounded-full">

            <div
              className="h-4 bg-green-600 rounded-full transition-all"
              style={{
                width: `${(completed / challenges.length) * 100}%`,
              }}
            />

          </div>

        </div>

        {/* Challenge Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

          {challenges.map((challenge, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
            >

              <Target className="text-green-600 mb-4" size={34} />

              <h2 className="text-xl font-bold">
                {challenge.title}
              </h2>

              <div className="flex justify-between mt-4">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold
                  ${
                    challenge.difficulty === "Easy"
                      ? "bg-green-100 text-green-700"
                      : challenge.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {challenge.difficulty}
                </span>

                <span className="flex items-center gap-1 font-semibold text-yellow-600">
                  <Coins size={18} />
                  {challenge.reward}
                </span>

              </div>

              {/* Progress */}

              <div className="mt-6">

                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{challenge.progress}%</span>
                </div>

                <div className="h-3 bg-gray-200 rounded-full">

                  <div
                    className="h-3 bg-green-600 rounded-full"
                    style={{
                      width: `${challenge.progress}%`,
                    }}
                  />

                </div>

              </div>

              <button
                onClick={() => toggleTask(index)}
                className={`mt-6 w-full py-3 rounded-xl font-semibold transition
                ${
                  challenge.done
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 hover:bg-green-600 hover:text-white"
                }`}
              >

                {challenge.done ? (
                  <>
                    <CheckCircle2
                      className="inline mr-2"
                      size={18}
                    />
                    Completed
                  </>
                ) : (
                  "Complete Challenge"
                )}

              </button>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}

export default Challenges;