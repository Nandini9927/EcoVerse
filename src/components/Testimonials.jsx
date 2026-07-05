import { Star } from "lucide-react";

const reviews = [
  {
    name: "Aarav Sharma",
    role: "Student",
    text: "EcoVerse motivated me to adopt eco-friendly habits every day.",
  },
  {
    name: "Priya Verma",
    role: "Software Engineer",
    text: "The dashboard is beautiful and tracking my progress is really fun.",
  },
  {
    name: "Rohan Gupta",
    role: "Designer",
    text: "Gamification makes sustainability exciting. Amazing experience!",
  },
];

function Testimonials() {
  return (
    <section className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center">
          What Our Users Say
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-16">
          Thousands of people are already making a difference.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition"
            >
              <div className="flex gap-1 text-yellow-400 mb-4">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>

              <p className="text-gray-600">
                "{review.text}"
              </p>

              <h3 className="mt-6 font-bold">
                {review.name}
              </h3>

              <p className="text-gray-500">
                {review.role}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials;