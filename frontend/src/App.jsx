import { Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";

// Layouts
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// User Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Contacts from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Departments from "./pages/Departments";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminHome from "./pages/admin/AdminHome";
import AdminAbout from "./pages/admin/AdminAbout";
import AdminDoctors from "./pages/admin/AdminDoctors";
import AdminDepartments from "./pages/admin/AdminDepartments";
import AdminGallery from "./pages/admin/AdminGallery";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminLogin from "./pages/admin/AdminLogin";

function App() {
  return (
    <ErrorBoundary>
      <Routes>

        {/* ================= USER ROUTES ================= */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          {/* <Route path="services" element={<Services />} /> */}
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contacts />} />
          <Route path="departments" element={<Departments />} />
          <Route path="doctors" element={<Doctors />} />
        </Route>

        {/* ================= ADMIN LOGIN ================= */}
        <Route path="/login" element={<AdminLogin />} />

        {/* ================= ADMIN PANEL ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="home" element={<AdminHome />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="departments" element={<AdminDepartments />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="contacts" element={<AdminContacts />} />
        </Route>

      </Routes>
    </ErrorBoundary>
  );
}

export default App;
