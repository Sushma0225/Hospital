import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Stethoscope,
  Building2,
  CalendarCheck,
  MessageSquare,
  Image,
  Info,
} from "lucide-react";

function AdminSidebar() {
  const location = useLocation();

  const menuItem = (to, label, Icon) => {
    const isActive = location.pathname === to;

    return (
      <li>
        <Link
          to={to}
          className={`flex items-center gap-4 rounded-xl px-6 py-4 text-base font-semibold transition-all duration-300
            ${
              isActive
                ? "bg-pink-400 text-white shadow-md"
                : "text-pink-700 hover:bg-pink-100 hover:text-pink-900"
            }`}
        >
          <Icon size={24} />
          {label}
        </Link>
      </li>
    );
  };

  return (
    <aside className="min-h-screen w-96 bg-pink-50 border-r border-pink-200 shadow-lg">
      
      {/* Header */}
      <div className="h-28 px-6 flex flex-col justify-center border-b border-pink-200">
        <h2 className="text-3xl font-bold text-pink-500">
          Admin Panel
        </h2>
        <p className="text-base text-pink-400">
          Hospital Management
        </p>
      </div>

      {/* Menu */}
      <ul className="p-6 space-y-3">
        {menuItem("/admin/home", "Home", Home)}
        {menuItem("/admin/about", "About", Info)}
        {menuItem("/admin/departments", "Departments", Building2)}
        {menuItem("/admin/doctors", "Doctors", Stethoscope)}
        {menuItem("/admin/gallery", "Gallery", Image)}
        {menuItem("/admin/contacts", "Contacts", MessageSquare)}
        {menuItem("/admin/appointments", "Appointments", CalendarCheck)}
      </ul>
    </aside>
  );
}

export default AdminSidebar;
