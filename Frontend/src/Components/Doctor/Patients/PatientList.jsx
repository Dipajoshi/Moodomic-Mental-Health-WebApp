import patient1 from "../../../assets/dipaPic.jpg";
import patient2 from "../../../assets/dipaPic.jpg";

const patients = [
  {
    id: 1,
    name: "Dipa Joshi",
    email: "dipa@example.com",
    lastVisit: "May 10, 2025",
    image: patient1,
  },
  {
    id: 2,
    name: "Dipa Joshi",
    email: "dipa@example.com",
    lastVisit: "May 5, 2025",
    image: patient2,
  },
  {
    id: 3,
    name: "Dipa Joshi",
    email: "dipa@example.com",
    lastVisit: "May 5, 2025",
    image: patient2,
  },
  {
    id: 4,
    name: "Dipa Joshi",
    email: "dipa@example.com",
    lastVisit: "May 5, 2025",
    image: patient2,
  },
];

export default function PatientList() {
  return (
    <div className="md:mx-24 py-[5rem]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">My Patients</h2>
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-indigo-50 text-gray-600">
            <tr>
              <th className="px-6 py-3">Patient</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Last Visit</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border-t">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={patient.image}
                    alt={patient.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  {patient.name}
                </td>
                <td className="px-6 py-4">{patient.email}</td>
                <td className="px-6 py-4">{patient.lastVisit}</td>
                <td className="px-6 py-4">
                  <button className="text-indigo-600 hover:underline text-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
