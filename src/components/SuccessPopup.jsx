import { motion, AnimatePresence } from "framer-motion";

function SuccessPopup({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center w-[380px]">

            <h1 className="text-5xl mb-4">🎉</h1>

            <h2 className="text-3xl font-bold text-green-700">
              Congratulations!
            </h2>

            <p className="mt-4 text-gray-600 text-lg">
              Challenge Completed Successfully
            </p>

            <div className="mt-8 space-y-3">

              <div className="text-green-600 font-bold text-xl">
                +10 Eco Points
              </div>

              <div className="text-green-600 font-bold text-xl">
                +1 Tree Saved
              </div>

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SuccessPopup;