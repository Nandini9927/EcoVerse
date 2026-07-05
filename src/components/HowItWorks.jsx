import { UserPlus, CheckCircle2, Trophy } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus size={42} className="text-green-600" />,
      title: "Create Account",
      desc: "Join EcoVerse and start your sustainability journey."
    },
    {
      icon: <CheckCircle2 size={42} className="text-green-600" />,
      title: "Complete Challenges",
      desc: "Finish daily eco-friendly tasks and earn Eco Points."
    },
    {
      icon: <Trophy size={42} className="text-green-600" />,
      title: "Earn Rewards",
      desc: "Unlock badges, achievements and climb the leaderboard."
    }
  ];

  return (
    <section className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center">
          How EcoVerse Works
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-16">
          Three simple steps to create a greener future.
        </p>

        <div className="grid md:grid-cols-3 gap-10">

          {steps.map((step, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-10 text-center hover:-translate-y-2 transition"
            >

              <div className="flex justify-center">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {step.title}
              </h3>

              <p className="text-gray-500 mt-4">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;