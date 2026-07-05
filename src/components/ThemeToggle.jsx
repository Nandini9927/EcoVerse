import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {

  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (

    <button
      onClick={toggleTheme}
      className="bg-white shadow-lg rounded-full p-3 hover:scale-110 transition"
    >

      {darkMode ? (
        <Sun className="text-yellow-500" />
      ) : (
        <Moon className="text-gray-700" />
      )}

    </button>

  );

}

export default ThemeToggle;