import { useState } from "react";
import { Gift, Coins, Lock, CheckCircle2 } from "lucide-react";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

function Rewards() {
  const [coins] = useState(320);

  const rewards = [
    {
      title: "Bronze Eco Badge",
      cost: 100,
      unlocked: true,
    },
    {
      title: "Silver Eco Badge",
      cost: 200,
      unlocked: true,
    },
    {
      title: "Gold Eco Badge",
      cost: 300,
      unlocked: true,
    },
    {
      title: "Plant a Tree Certificate",
      cost: 450,
      unlocked: false,
    },
    {
      title: "Eco Champion Trophy",
      cost: 600,
      unlocked: false,
    },
    {
      title: "Premium Green Membership",
      cost: 1000,
      unlocked: false,
    },
  ];

  return (
    <div className="min-h-screen bg-green-50 flex">

      <Sidebar />

      <main className="flex-1 p-8">

        <TopBar />

        <h1 className="text-4xl font-bold text-green-700 mt-6">
          🏆 Rewards Center
        </h1>

        <p className="text-gray-500 mt-2">
          Redeem your Eco Coins and unlock exclusive rewards.
        </p>

        {/* Coin Card */}

        <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-3xl p-8 mt-8 shadow-xl">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-lg opacity-90">
                Available Eco Coins
              </p>

              <h2 className="text-6xl font-bold mt-3">
                {coins}
              </h2>

            </div>

            <Coins size={70} />

          </div>

        </div>

        {/* Progress */}

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

          <div className="flex justify-between mb-3">

            <span className="font-semibold">
              Reward Progress
            </span>

            <span>
              {coins}/1000 Coins
            </span>

          </div>

          <div className="h-4 bg-gray-200 rounded-full">

            <div
              className="h-4 bg-green-600 rounded-full"
              style={{
                width: `${(coins / 1000) * 100}%`,
              }}
            />

          </div>

        </div>

        {/* Reward Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

          {rewards.map((reward, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
            >

              <Gift
                className="text-green-600 mb-5"
                size={40}
              />

              <h2 className="text-xl font-bold">
                {reward.title}
              </h2>

              <p className="mt-3 text-gray-500">
                Cost:
                <span className="font-bold text-green-700 ml-2">
                  {reward.cost} Coins
                </span>
              </p>

              <button
                disabled={!reward.unlocked}
                className={`mt-8 w-full py-3 rounded-xl font-semibold transition
                ${
                  reward.unlocked
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >

                {reward.unlocked ? (
                  <>
                    <CheckCircle2
                      className="inline mr-2"
                      size={18}
                    />
                    Redeem
                  </>
                ) : (
                  <>
                    <Lock
                      className="inline mr-2"
                      size={18}
                    />
                    Locked
                  </>
                )}

              </button>

            </div>

          ))}

        </div>

        {/* Achievement */}

        <div className="bg-yellow-100 rounded-3xl p-8 mt-10 border border-yellow-300">

          <h2 className="text-2xl font-bold text-yellow-700">
            🌟 Next Milestone
          </h2>

          <p className="mt-3 text-gray-700">
            Earn <b>{1000 - coins}</b> more Eco Coins to unlock the
            <span className="font-bold text-green-700">
              {" "}Premium Green Membership.
            </span>
          </p>

        </div>

      </main>

    </div>
  );
}

export default Rewards;