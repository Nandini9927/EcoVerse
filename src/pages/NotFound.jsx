import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-emerald-50 flex items-center justify-center">

      <div className="text-center">

        <h1 className="text-8xl font-extrabold text-green-600">
          404
        </h1>

        <h2 className="text-4xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4">
          Oops! The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full transition"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default NotFound;