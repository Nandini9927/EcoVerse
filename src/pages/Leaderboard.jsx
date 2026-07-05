import { useContext } from "react";
import { EcoContext } from "../context/EcoContext";
import { Trophy, Medal, Award } from "lucide-react";

function Leaderboard() {
  const { ecoScore } = useContext(EcoContext);

  const users = [
    {
      name: "Nandini",
      score: ecoScore,
    },
    {
      name: "Rahul",
      score: 96,
    },
    {
      name: "Priya",
      score: 91,
    },
    {
      name: "Aman",
      score: 88,
    },
    {
      name: "Sneha",
      score: 84,
    },
  ];

  users.sort((a, b) => b.score - a.score);

  return (
    <div className="min-h-screen bg-green-50 p-10">

      <h1 className="text-4xl font-bold text-center text-green-700 mb-10">
        🏆 Eco Leaderboard
      </h1>

      <div className="max-w-3xl mx-auto space-y-5">

        {users.map((user, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center hover:scale-105 transition"
          >

            <div className="flex items-center gap-4">

              {index === 0 && (
                <Trophy className="text-yellow-500" />
              )}

              {index === 1 && (
                <Medal className="text-gray-500" />
              )}

              {index === 2 && (
                <Award className="text-orange-500" />
              )}

              {index > 2 && (
                <span className="font-bold text-xl">
                  #{index + 1}
                </span>
              )}

              <div>

                <h2 className="text-xl font-bold">
                  {user.name}
                </h2>

                <p className="text-gray-500">
                  Eco Warrior
                </p>

              </div>

            </div>

            <div className="text-2xl font-bold text-green-700">
              {user.score}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Leaderboard;