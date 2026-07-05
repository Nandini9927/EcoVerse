function NotificationPanel() {
  const notifications = [
    {
      id: 1,
      icon: "✅",
      title: "Challenge Completed",
      time: "2 mins ago",
    },
    {
      id: 2,
      icon: "🏆",
      title: "Gold Badge Unlocked",
      time: "10 mins ago",
    },
    {
      id: 3,
      icon: "💰",
      title: "+50 Eco Coins Earned",
      time: "20 mins ago",
    },
    {
      id: 4,
      icon: "🌱",
      title: "Keep Saving the Planet!",
      time: "Today",
    },
  ];

  return (
    <div className="absolute top-16 right-0 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-50">

      <div className="p-5 border-b">
        <h2 className="text-xl font-bold">
          🔔 Notifications
        </h2>
      </div>

      <div className="max-h-80 overflow-y-auto">

        {notifications.map((item) => (

          <div
            key={item.id}
            className="flex gap-4 p-4 hover:bg-green-50 transition cursor-pointer border-b"
          >

            <div className="text-2xl">
              {item.icon}
            </div>

            <div>

              <p className="font-semibold">
                {item.title}
              </p>

              <p className="text-sm text-gray-500">
                {item.time}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NotificationPanel;