import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import earth from "../assets/earth.svg";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-100 flex items-center pt-24">

      {/* Background Blur */}
      <div className="absolute w-80 h-80 md:w-96 md:h-96 bg-green-300 rounded-full blur-[140px] opacity-30 -top-20 -left-20"></div>

      <div className="absolute w-80 h-80 md:w-96 md:h-96 bg-emerald-300 rounded-full blur-[150px] opacity-30 bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center px-6 md:px-10 relative z-10">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold mb-6 text-sm md:text-base">
            🌱 Sustainable Future Starts Today
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-tight tracking-tight text-gray-900">
            Small
            <br />

            <span className="text-green-600">
              Actions.
            </span>

            <br />

            Big Impact.
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-xl leading-8 mt-8">
            EcoVerse empowers you to reduce your carbon footprint,
            complete eco-friendly challenges, earn rewards,
            and create a greener future through technology.
          </p>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 mt-10">

            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-4 rounded-full text-white font-semibold shadow-xl hover:scale-105 transition"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="border-2 border-green-600 text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-600 hover:text-white transition"
            >
              Explore
            </button>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-14 text-center">

            <div>

              <h2 className="text-2xl md:text-4xl font-bold text-green-600">
                150K+
              </h2>

              <p className="text-gray-500 text-sm md:text-base">
                Active Users
              </p>

            </div>

            <div>

              <h2 className="text-2xl md:text-4xl font-bold text-green-600">
                25K+
              </h2>

              <p className="text-gray-500 text-sm md:text-base">
                Trees Saved
              </p>

            </div>

            <div>

              <h2 className="text-2xl md:text-4xl font-bold text-green-600">
                2M+
              </h2>

              <p className="text-gray-500 text-sm md:text-base">
                Challenges
              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center mt-10 lg:mt-0"
        >

          {/* Eco Score */}

          <div className="absolute top-4 md:top-10 left-0 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-4 md:p-5">

            <p className="text-gray-500 text-xs md:text-sm">
              Eco Score
            </p>

            <h2 className="text-2xl md:text-4xl font-bold text-green-600">
              92
            </h2>

          </div>

          {/* Trees */}

          <div className="absolute bottom-4 md:bottom-10 right-0 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-4 md:p-5">

            <p className="text-gray-500 text-xs md:text-sm">
              Trees Saved
            </p>

            <h2 className="text-2xl md:text-4xl font-bold text-green-600">
              48
            </h2>

          </div>

          <img
            src={earth}
            alt="Earth"
            className="w-72 sm:w-96 lg:w-[520px] drop-shadow-2xl animate-pulse"
          />

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;