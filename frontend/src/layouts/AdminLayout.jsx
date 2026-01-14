import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import AdminSidebar from "../pages/admin/AdminSidebar.jsx";
import AdminNavbar from "../pages/admin/AdminNavbar.jsx";

function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* SIDEBAR */}
      <AdminSidebar />

      {/* RIGHT SIDE */}
      <div className="flex flex-col flex-1">
        {/* NAVBAR */}
        <AdminNavbar />

        {/* PAGE CONTENT */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
