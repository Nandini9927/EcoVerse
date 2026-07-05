import { Trophy, Medal, Award, Crown } from "lucide-react";
import { useContext } from "react";
import { EcoContext } from "../context/EcoContext";

function LeaderboardCard() {
  const { ecoScore } = useContext(EcoContext);

  const users = [
    {
      name: "Nandini 👑",
      score: ecoScore,
      role: "Eco Master",
    },
    {
      name: "Rahul",
      score: 88,
      role: "Eco Warrior",
    },
    {
      name: "Priya",
      score: 84,
      role: "Eco Warrior",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">

      <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <Trophy className="text-yellow-500" />
        Top Eco Warriors
      </h2>

      <div className="space-y-5">

        {/* Rank 1 */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-3xl p-6 shadow-xl">

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-4">

              <div className="bg-white p-3 rounded-full">
                <Crown className="text-yellow-500" size={30} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  {users[0].name}
                </h3>

                <p className="opacity-90">
                  {users[0].role}
                </p>
              </div>

            </div>

            <div className="text-right">

              <h2 className="text-4xl font-bold">
                {users[0].score}
              </h2>

              <p className="text-sm">
                Eco Points
              </p>

            </div>

          </div>

        </div>

        {/* Rank 2 */}

        <div className="flex justify-between items-center bg-gray-50 rounded-2xl p-5">

          <div className="flex items-center gap-4">

            <Medal className="text-gray-500" />

            <div>

              <h3 className="font-bold">
                {users[1].name}
              </h3>

              <p className="text-gray-500 text-sm">
                {users[1].role}
              </p>

            </div>

          </div>

          <h2 className="text-2xl font-bold text-gray-700">
            {users[1].score}
          </h2>

        </div>

        {/* Rank 3 */}

        <div className="flex justify-between items-center bg-gray-50 rounded-2xl p-5">

          <div className="flex items-center gap-4">

            <Award className="text-orange-500" />

            <div>

              <h3 className="font-bold">
                {users[2].name}
              </h3>

              <p className="text-gray-500 text-sm">
                {users[2].role}
              </p>

            </div>

          </div>

          <h2 className="text-2xl font-bold text-gray-700">
            {users[2].score}
          </h2>

        </div>

      </div>

      <div className="mt-8 bg-green-50 rounded-2xl p-4 text-center">

        <h3 className="font-semibold text-green-700">
          🌱 Keep completing challenges
        </h3>

        <p className="text-sm text-gray-600 mt-1">
          Earn Eco Points and maintain your #1 position.
        </p>

      </div>

    </div>
  );
}

export default LeaderboardCard;