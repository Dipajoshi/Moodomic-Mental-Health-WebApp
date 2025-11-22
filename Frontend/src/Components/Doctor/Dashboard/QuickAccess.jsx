import { Link } from "react-router-dom";
import { FiUsers, FiMessageCircle, FiUserCheck } from "react-icons/fi";

export default function QuickAccess() {
  return (
    <div className="mt-12 max-w-5xl mx-auto flex flex-col md:flex-row justify-center gap-10 px-6">
      <Link
        to="/doctor/patients-request"
        className="flex flex-col items-center justify-center flex-1 bg-indigo-100 hover:bg-indigo-200 transition-colors rounded-3xl shadow-md p-8 cursor-pointer"
        aria-label="Go to Patient Requests"
      >
        <FiUsers className="text-indigo-600 mb-4" size={48} />
        <span className="text-indigo-700 text-2xl font-semibold">
          Patient Requests
        </span>
        <p className="text-indigo-600 mt-2 text-center max-w-xs">
          Review and manage incoming patient requests quickly.
        </p>
      </Link>

      <Link
        to="/doctor/patients"
        className="flex flex-col items-center justify-center flex-1 bg-indigo-100 hover:bg-indigo-200 transition-colors rounded-3xl shadow-md p-8 cursor-pointer"
        aria-label="Go to Patients"
      >
        <FiUserCheck className="text-indigo-600 mb-4" size={48} />
        <span className="text-indigo-700 text-2xl font-semibold">Patients</span>
        <p className="text-indigo-600 mt-2 text-center max-w-xs">
          View and manage your patient list.
        </p>
      </Link>

      <Link
        to="/doctor/messages"
        className="flex flex-col items-center justify-center flex-1 bg-indigo-100 hover:bg-indigo-200 transition-colors rounded-3xl shadow-md p-8 cursor-pointer"
        aria-label="Go to Messages"
      >
        <FiMessageCircle className="text-indigo-600 mb-4" size={48} />
        <span className="text-indigo-700 text-2xl font-semibold">Messages</span>
        <p className="text-indigo-600 mt-2 text-center max-w-xs">
          Check and respond to patient messages instantly.
        </p>
      </Link>
    </div>
  );
}
