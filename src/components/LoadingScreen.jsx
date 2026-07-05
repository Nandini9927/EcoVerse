import { motion } from "framer-motion";

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-600 via-emerald-500 to-green-700 flex flex-col justify-center items-center z-[9999]">

      {/* Logo */}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-6xl md:text-7xl font-extrabold text-white"
      >
        🌿 EcoVerse
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-white mt-4 text-lg md:text-xl"
      >
        Building a Greener Future...
      </motion.p>

      {/* Loader */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
        className="mt-10 w-14 h-14 border-4 border-white border-t-transparent rounded-full"
      />

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
          repeat: Infinity,
          repeatType: "reverse",
          duration: 1,
        }}
        className="text-white mt-6 tracking-widest"
      >
        Loading...
      </motion.p>

    </div>
  );
}

export default LoadingScreen;