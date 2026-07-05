import {
  Leaf,
  Trophy,
  Trees,
  Flame,
  ArrowUpRight,
} from "lucide-react";

function DashboardPreview() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-8">

        {/* Left */}

        <div>

          <p className="text-green-600 font-semibold">
            🌿 Smart Dashboard
          </p>

          <h2 className="text-5xl font-bold mt-4 leading-tight">
            Track Your Eco Journey
            <span className="text-green-600"> In Real Time</span>
          </h2>

          <p className="text-gray-500 mt-6 text-lg">
            Monitor your Eco Score, complete sustainability challenges,
            earn rewards and visualize your environmental impact through
            an intelligent dashboard.
          </p>

          <button className="mt-10 bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 transition">
            Explore Dashboard
          </button>

        </div>

        {/* Right Dashboard */}

        <div className="bg-white rounded-[35px] shadow-2xl p-8 border">

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-green-50 rounded-2xl p-5">

              <Leaf className="text-green-600 mb-3"/>

              <h3 className="text-3xl font-bold">
                92
              </h3>

              <p className="text-gray-500">
                Eco Score
              </p>

            </div>

            <div className="bg-yellow-50 rounded-2xl p-5">

              <Trophy className="text-yellow-500 mb-3"/>

              <h3 className="text-3xl font-bold">
                Gold
              </h3>

              <p className="text-gray-500">
                Badge
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-5">

              <Trees className="text-green-600 mb-3"/>

              <h3 className="text-3xl font-bold">
                48
              </h3>

              <p className="text-gray-500">
                Trees Saved
              </p>

            </div>

            <div className="bg-red-50 rounded-2xl p-5">

              <Flame className="text-red-500 mb-3"/>

              <h3 className="text-3xl font-bold">
                18 Days
              </h3>

              <p className="text-gray-500">
                Eco Streak
              </p>

            </div>

          </div>

          <div className="mt-8 bg-green-50 rounded-3xl p-6">

            <div className="flex justify-between">

              <div>

                <h3 className="font-bold text-xl">
                  Weekly Progress
                </h3>

                <p className="text-gray-500">
                  Excellent Performance
                </p>

              </div>

              <ArrowUpRight className="text-green-600"/>

            </div>

            <div className="mt-6 w-full h-4 rounded-full bg-gray-200">

              <div className="w-[82%] h-4 rounded-full bg-green-600"></div>

            </div>

            <p className="mt-4 font-semibold text-green-700">
              82% Goal Completed
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;