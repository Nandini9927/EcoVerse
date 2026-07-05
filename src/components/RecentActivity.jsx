import { Leaf, Trophy, Trees } from "lucide-react";

const activities = [
  {
    icon: <Leaf className="text-green-600"/>,
    text: "Completed Water Saving Challenge",
  },
  {
    icon: <Trees className="text-emerald-600"/>,
    text: "Saved 3 Trees this week",
  },
  {
    icon: <Trophy className="text-yellow-500"/>,
    text: "Unlocked Gold Eco Badge",
  },
];

function RecentActivity() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-8">
        Recent Activity
      </h2>

      <div className="space-y-6">

        {activities.map((item,index)=>(

          <div
            key={index}
            className="flex items-center gap-5"
          >

            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              {item.icon}
            </div>

            <p>{item.text}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecentActivity;