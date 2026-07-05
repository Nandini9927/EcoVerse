import { useContext } from "react";
import { EcoContext } from "../context/EcoContext";

import {
  Leaf,
  Trees,
  Flame,
  Trophy,
  Coins,
  Star,
} from "lucide-react";

function DashboardCards() {
  const {
    ecoScore,
    treesSaved,
    ecoCoins,
    level,
  } = useContext(EcoContext);

  const cards = [
    {
      title: "Eco Score",
      value: ecoScore,
      icon: <Leaf size={32} />,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Trees Saved",
      value: treesSaved,
      icon: <Trees size={32} />,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Carbon Reduced",
      value: "128 kg",
      icon: <Flame size={32} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Rewards",
      value: "Gold",
      icon: <Trophy size={32} />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Eco Coins",
      value: ecoCoins,
      icon: <Coins size={32} />,
      color: "bg-lime-100 text-lime-700",
    },
    {
      title: "Level",
      value: level,
      icon: <Star size={32} />,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="
            bg-white
            dark:bg-gray-800
            rounded-3xl
            shadow-lg
            p-6
            hover:shadow-2xl
            hover:-translate-y-2
            transition-all
            duration-300
          "
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.color}`}
          >
            {card.icon}
          </div>

          <h2 className="mt-6 text-4xl font-bold dark:text-white">
            {card.value}
          </h2>

          <p className="text-gray-500 dark:text-gray-300 mt-2">
            {card.title}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;