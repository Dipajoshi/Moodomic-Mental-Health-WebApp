import { NavLink } from 'react-router-dom';
import { FaUserMd, FaUsers, FaBullhorn, FaCog, FaTachometerAlt } from 'react-icons/fa';
import logo from '../assets/logo.png';

const AdminSidebar = () => {
  return (
    <aside className="h-screen bg-white shadow-md flex fixed flex-col w-[15rem] pt-8 mt-[4.4rem]">

      <nav className="flex-1 px-4 space-y-2">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaTachometerAlt className="mr-3" />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/manage-admin"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaUserMd className="mr-3" />
          Manage Admins
        </NavLink>
        <NavLink
          to="/admin/manage-doctors"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaUserMd className="mr-3" />
          Manage Doctors
        </NavLink>

        <NavLink
          to="/admin/manage-users"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaUsers className="mr-3" />
          Manage Users
        </NavLink>

        <NavLink
          to="/admin/announcements"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaBullhorn className="mr-3" />
          Announcements
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `flex items-center px-4 py-3 rounded-md hover:bg-blue-100 ${isActive ? 'bg-blue-100 font-semibold' : ''}`
          }
        >
          <FaCog className="mr-3" />
          Settings
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
