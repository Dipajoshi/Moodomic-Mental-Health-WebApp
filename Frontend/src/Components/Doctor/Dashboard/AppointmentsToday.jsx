import patient1 from "../../../assets/dipaPic.jpg";
import patient2 from "../../../assets/dipaPic.jpg";
import patient3 from "../../../assets/dipaPic.jpg";

const appointments = [
  {
    id: 1,
    name: "Dipa Joshi",
    time: "10:00 AM",
    type: "Online",
    status: "Confirmed",
    image: patient1,
  },
  {
    id: 2,
    name: "Dipa Joshi",
    time: "11:30 AM",
    type: "In-person",
    status: "Pending",
    image: patient2,
  },
  {
    id: 3,
    name: "Divya",
    time: "2:00 PM",
    type: "Online",
    status: "Cancelled",
    image: patient3,
  },
];

export default function AppointmentsToday() {
  return (
    <div className="md:mx-24 mb-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📅 Today’s Appointments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"> 
        {appointments.map((appt) => (
          <div
            key={appt.id}
            className="bg-white shadow-md rounded-2xl p-5 flex items-center gap-5 hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={appt.image}
              alt={appt.name}
              className="w-16 h-16 rounded-full object-cover border border-indigo-200"
            />

            {/* Info */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">{appt.name}</h3>
              <p className="text-sm text-gray-500">{appt.time} • {appt.type}</p>

              {/* Status Badge */}
              <span
                className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full font-medium
                  ${
                    appt.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : appt.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-600"
                  }
                `}
              >
                {appt.status}
              </span>
            </div>

            {/* View Button */}
            <button className="text-indigo-600 text-sm font-medium underline hover:text-indigo-800">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
