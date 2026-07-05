import { useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-100 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-green-300 rounded-full blur-[140px] opacity-30 -top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-emerald-300 rounded-full blur-[140px] opacity-30 bottom-0 right-0"></div>

      {/* Card */}
      <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-[90%] max-w-md z-10">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Leaf className="text-green-600" size={30} />
          <h1 className="text-3xl font-bold text-green-700">
            EcoVerse
          </h1>
        </div>

        <h2 className="text-center text-2xl font-bold mb-2">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Login to continue your eco journey
        </p>

        {/* Inputs */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account? <span className="text-green-600 cursor-pointer">Sign up</span>
        </p>

      </div>
    </div>
  );
}

export default Login;