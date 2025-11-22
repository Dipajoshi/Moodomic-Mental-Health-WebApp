

export default function StatsGrid() {
  const stats = [
    {
      title: "Appointments Today",
      value: 5,
      icon: "📅",
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Total Patients",
      value: 32,
      icon: "🧑‍🤝‍🧑",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Upcoming Appointments",
      value: 7,
      icon: "⏰",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Unread Messages",
      value: 3,
      icon: "💬",
      color: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:mx-24 mt-10 mb-10">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-white/70 backdrop-blur-sm border border-gray-100 shadow-xl rounded-3xl p-6 flex items-center gap-5 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        >
          {/* Icon */}
          <div
            className={`w-14 h-14 flex items-center justify-center rounded-xl text-3xl font-bold shadow-inner ${item.color}`}
          >
            {item.icon}
          </div>

          {/* Info */}
          <div>
            <p className="text-gray-500 text-sm font-medium tracking-wide">{item.title}</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-1">{item.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
