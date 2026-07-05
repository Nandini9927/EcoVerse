import { Leaf, Trophy, BarChart3, Users } from "lucide-react";

const features = [
  {
    icon: <Leaf size={40} className="text-green-600" />,
    title: "Daily Challenges",
    desc: "Complete eco-friendly tasks and build sustainable habits."
  },
  {
    icon: <BarChart3 size={40} className="text-green-600" />,
    title: "Carbon Tracker",
    desc: "Monitor your carbon footprint with smart analytics."
  },
  {
    icon: <Trophy size={40} className="text-green-600" />,
    title: "Rewards",
    desc: "Earn badges, Eco Points and unlock achievements."
  },
  {
    icon: <Users size={40} className="text-green-600" />,
    title: "Community",
    desc: "Join thousands of eco warriors around the world."
  }
];

function Features() {
  return (
    <section className="py-24 bg-white">
      <h2 className="text-5xl font-bold text-center mb-16">
        Why EcoVerse?
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">

        {features.map((item, index) => (

          <div
            key={index}
            className="rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
          >

            {item.icon}

            <h3 className="text-2xl font-bold mt-6">
              {item.title}
            </h3>

            <p className="text-gray-500 mt-4">
              {item.desc}
            </p>

          </div>

        ))}

      </div>
    </section>
  );
}

export default Features;