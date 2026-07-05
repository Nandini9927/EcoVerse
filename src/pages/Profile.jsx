import {
  User,
  Leaf,
  Trees,
  Coins,
  Trophy,
  Star,
  Award,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

function Profile() {
  return (
    <div className="min-h-screen bg-green-50 flex">

      <Sidebar />

      <main className="flex-1 p-8">

        <TopBar />

        <h1 className="text-4xl font-bold text-green-700 mt-6">
          👤 My Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Track your sustainability journey.
        </p>

        {/* Profile Card */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8 flex flex-col lg:flex-row items-center justify-between">

          <div className="flex items-center gap-6">

            <img
              src="https://i.pravatar.cc/200?img=5"
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-green-500"
            />

            <div>

              <h2 className="text-3xl font-bold">
                Nandini 👑
              </h2>

              <p className="text-gray-500 mt-2">
                Eco Warrior
              </p>

              <div className="flex items-center gap-2 mt-3">

                <Star
                  className="text-yellow-500"
                  size={22}
                />

                <span className="font-semibold">
                  Level 12
                </span>

              </div>

            </div>

          </div>

          <div className="mt-8 lg:mt-0 text-center">

            <h2 className="text-5xl font-bold text-green-700">
              92
            </h2>

            <p className="text-gray-500">
              Eco Score
            </p>

          </div>

        </div>

        {/* Progress */}

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">

          <div className="flex justify-between mb-3">

            <span className="font-semibold">
              Level Progress
            </span>

            <span>
              92%
            </span>

          </div>

          <div className="h-4 bg-gray-200 rounded-full">

            <div
              className="h-4 bg-green-600 rounded-full"
              style={{ width: "92%" }}
            />

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <Leaf
              className="text-green-600"
              size={35}
            />

            <h2 className="text-4xl font-bold mt-5">
              92
            </h2>

            <p className="text-gray-500 mt-2">
              Eco Score
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <Trees
              className="text-emerald-600"
              size={35}
            />

            <h2 className="text-4xl font-bold mt-5">
              49
            </h2>

            <p className="text-gray-500 mt-2">
              Trees Saved
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <Coins
              className="text-yellow-500"
              size={35}
            />

            <h2 className="text-4xl font-bold mt-5">
              320
            </h2>

            <p className="text-gray-500 mt-2">
              Eco Coins
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <Trophy
              className="text-orange-500"
              size={35}
            />

            <h2 className="text-4xl font-bold mt-5">
              Gold
            </h2>

            <p className="text-gray-500 mt-2">
              Rank
            </p>

          </div>

        </div>

        {/* Achievements */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

          <h2 className="text-2xl font-bold mb-8">
            🏆 Achievements
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-green-100 rounded-2xl p-6 text-center">

              <Award
                className="mx-auto text-green-700"
                size={45}
              />

              <h3 className="font-bold mt-4">
                Eco Beginner
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Completed first eco challenge.
              </p>

            </div>

            <div className="bg-yellow-100 rounded-2xl p-6 text-center">

              <Trophy
                className="mx-auto text-yellow-600"
                size={45}
              />

              <h3 className="font-bold mt-4">
                Green Champion
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Reached Eco Score above 90.
              </p>

            </div>

            <div className="bg-emerald-100 rounded-2xl p-6 text-center">

              <Leaf
                className="mx-auto text-green-700"
                size={45}
              />

              <h3 className="font-bold mt-4">
                Tree Protector
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Saved more than 45 trees.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Profile;