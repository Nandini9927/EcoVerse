import { useState } from "react";
import { Bot, Send, X, MessageCircle } from "lucide-react";

function EcoBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello Nandini! Ask me anything about sustainability.",
    },
  ]);

  const getReply = (text) => {
    const msg = text.toLowerCase();

    if (msg.includes("water")) {
      return "💧 Save water by turning off the tap while brushing and taking shorter showers.";
    }

    if (msg.includes("plastic")) {
      return "♻️ Replace single-use plastics with reusable bottles and bags.";
    }

    if (msg.includes("carbon")) {
      return "🌍 Reduce your carbon footprint by walking, cycling, or using public transport.";
    }

    if (msg.includes("tree")) {
      return "🌳 Planting trees improves air quality and helps fight climate change.";
    }

    if (msg.includes("energy")) {
      return "⚡ Switch off lights and unplug devices when not in use to save energy.";
    }

    return "🌱 Every small eco-friendly action counts! Keep building sustainable habits.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const botMessage = {
      sender: "bot",
      text: getReply(input),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-xl hover:bg-green-700 transition z-50"
      >
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </button>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-3xl shadow-2xl overflow-hidden z-50">

          {/* Header */}
          <div className="bg-green-600 text-white p-4 flex items-center gap-3">
            <Bot />

            <div>
              <h2 className="font-bold text-lg">
                EcoBot AI
              </h2>

              <p className="text-sm opacity-90">
                Your Sustainability Assistant
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-green-600 text-white ml-auto"
                    : "bg-white shadow"
                }`}
              >
                {msg.text}
              </div>

            ))}

          </div>

          {/* Input */}
          <div className="flex border-t">

            <input
              type="text"
              placeholder="Ask EcoBot..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 p-4 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-green-600 text-white px-5 hover:bg-green-700 transition"
            >
              <Send size={20} />
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default EcoBot;