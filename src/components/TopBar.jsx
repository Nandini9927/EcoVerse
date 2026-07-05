import { Bell, Search } from "lucide-react";
import { useState } from "react";
import NotificationPanel from "./NotificationPanel";

function TopBar() {

  const [open, setOpen] = useState(false);

  return (

    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">

      <div>

        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Here's your sustainability overview.
        </p>

      </div>

      <div className="flex items-center gap-4">

        {/* Search */}

        <div className="flex items-center bg-white rounded-full px-4 py-3 shadow-lg w-72">

          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="ml-3 outline-none w-full bg-transparent"
          />

        </div>

        {/* Notification */}

        <div className="relative">

          <button
            onClick={() => setOpen(!open)}
            className="relative bg-white p-4 rounded-full shadow-lg hover:scale-105 transition"
          >

            <Bell />

            {/* Notification Count */}

            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              4
            </span>

          </button>

          {open && <NotificationPanel />}

        </div>

        {/* Profile */}

        <div className="flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-lg">

          <img
            src="https://i.pravatar.cc/100?img=5"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />

          <div>

            <p className="font-semibold">
              Nandini
            </p>

            <span className="text-green-600 text-sm">
              Online
            </span>

          </div>

        </div>

      </div>

    </div>

  );
}

export default TopBar;