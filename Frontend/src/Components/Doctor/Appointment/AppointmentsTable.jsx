import patient1 from "../../../assets/dipaPic.jpg";
import patient2 from "../../../assets/dipaPic.jpg";

const appointments = [
  {
    id: 1,
    name: "Dipa Joshi",
    time: "2025-05-15 10:00 AM",
    type: "Online",
    status: "Confirmed",
    image: patient1,
  },
  {
    id: 2,
    name: "Dipa Joshi",
    time: "2025-05-15 2:00 PM",
    type: "In-person",
    status: "Completed",
    image: patient2,
  },
  {
    id: 3,
    name: "Dipa Joshi",
    time: "2025-05-15 2:00 PM",
    type: "In-person",
    status: "Completed",
    image: patient2,
  },
  {
    id: 4,
    name: "Dipa Joshi",
    time: "2025-05-15 2:00 PM",
    type: "In-person",
    status: "Completed",
    image: patient2,
  },
  {
    id: 4,
    name: "Dipa Joshi",
    time: "2025-05-15 2:00 PM",
    type: "In-person",
    status: "Completed",
    image: patient2,
  },
  {
    id: 4,
    name: "Dipa Joshi",
    time: "2025-05-15 2:00 PM",
    type: "In-person",
    status: "Completed",
    image: patient2,
  },
];

export default function AppointmentsTable() {
  return (
    <div className="md:mx-24 py-[5rem]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">All Appointments</h2>
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-indigo-50 text-gray-600">
            <tr>
              <th className="px-6 py-3">Patient</th>
              <th className="px-6 py-3">Date & Time</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="border-t">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={appt.image}
                    alt={appt.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  {appt.name}
                </td>
                <td className="px-6 py-4">{appt.time}</td>
                <td className="px-6 py-4">{appt.type}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      appt.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : appt.status === "Completed"
                        ? "bg-gray-200 text-gray-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {appt.status}
                  </span>
                </td>
                <td className="px-6 py-4 space-x-2">
                  <button className="text-indigo-600 hover:underline text-sm">View</button>
                  {appt.status === "Confirmed" && (
                    <button className="text-green-600 hover:underline text-sm">Complete</button>
                  )}
                  <button className="text-red-600 hover:underline text-sm">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
