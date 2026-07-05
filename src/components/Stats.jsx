import { Users, Trees, Recycle, Award } from "lucide-react";

const stats = [
  {
    icon: <Users size={38} className="text-green-600" />,
    number: "150K+",
    title: "Active Users",
  },
  {
    icon: <Trees size={38} className="text-green-600" />,
    number: "25K+",
    title: "Trees Saved",
  },
  {
    icon: <Recycle size={38} className="text-green-600" />,
    number: "2M+",
    title: "Challenges Completed",
  },
  {
    icon: <Award size={38} className="text-green-600" />,
    number: "98%",
    title: "Positive Impact",
  },
];

function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-10 text-center transition hover:-translate-y-2"
          >
            <div className="flex justify-center mb-4">
              {item.icon}
            </div>

            <h2 className="text-4xl font-bold text-green-600">
              {item.number}
            </h2>

            <p className="mt-3 text-gray-500">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;