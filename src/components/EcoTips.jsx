import { Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";

const tips = [
  "🌱 Plant one tree every month.",
  "💧 Save water while brushing your teeth.",
  "🚲 Use a bicycle for short distances.",
  "🔌 Unplug devices when not in use.",
  "♻ Recycle plastic, paper and glass.",
  "🛍 Carry a reusable shopping bag.",
  "🚿 Take shorter showers to save water.",
  "🌞 Use natural light during the day.",
];

function EcoTips() {
  const [tip, setTip] = useState("");

  useEffect(() => {
    const random = Math.floor(Math.random() * tips.length);
    setTip(tips[random]);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8 hover:shadow-xl transition">

      <div className="flex items-center gap-3 mb-4">
        <Lightbulb className="text-yellow-500" size={30} />
        <h2 className="text-2xl font-bold">Today's Eco Tip</h2>
      </div>

      <p className="text-gray-600 text-lg leading-8">
        {tip}
      </p>

    </div>
  );
}

export default EcoTips;