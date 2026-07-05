import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Leaf,
  Trophy,
  Target,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Carbon Tracker",
      path: "/carbon-tracker",
      icon: <Leaf size={20} />,
    },
    {
      name: "Challenges",
      path: "/challenges",
      icon: <Target size={20} />,
    },
    {
      name: "Rewards",
      path: "/rewards",
      icon: <Trophy size={20} />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  return (
    <>
      {/* Mobile Header */}

      <div className="lg:hidden fixed top-0 left-0 w-full bg-white shadow-md flex justify-between items-center px-6 py-4 z-50">

        <h1 className="text-2xl font-bold text-green-600">
          🌿 EcoVerse
        </h1>

        <button onClick={() => setOpen(true)}>
          <Menu size={30} />
        </button>

      </div>

      {/* Overlay */}

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
        fixed lg:static
        top-0 left-0
        h-screen
        w-72
        bg-white
        shadow-xl
        p-6
        flex
        flex-col
        justify-between
        z-50
        transform
        transition-transform
        duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }
      `}
      >
        {/* Top */}

        <div>

          <div className="flex justify-between items-center">

            <h1 className="text-3xl font-bold text-green-600">
              🌿 EcoVerse
            </h1>

            <button
              className="lg:hidden"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>

          </div>

          <div className="space-y-3 mt-10">

            {menu.map((item) => (

              <div
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setOpen(false);
                }}
                className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all

                ${
                  location.pathname === item.path
                    ? "bg-green-100 text-green-700 font-semibold shadow"
                    : "hover:bg-green-50"
                }`}
              >
                {item.icon}

                {item.name}

              </div>

            ))}

          </div>

        </div>

        {/* Logout */}

        <button className="flex items-center gap-3 p-4 rounded-xl text-red-500 hover:bg-red-100 transition">
          <LogOut size={20} />
          Logout
        </button>

      </aside>
    </>
  );
}

export default Sidebar;