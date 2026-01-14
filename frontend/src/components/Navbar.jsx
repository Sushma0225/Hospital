import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"; 
import Logo from "../assets/lab.jpeg";

function Navbar() {
  const modalRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [appointment, setAppointment] = useState({
    patientName: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    problem: "",
  });

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/appointments", appointment);
      alert("Appointment booked successfully ✅");
      setAppointment({
        patientName: "",
        phone: "",
        email: "",
        department: "",
        doctor: "",
        date: "",
        problem: "",
      });
      modalRef.current.close();
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment ❌");
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    {
      name: "Departments",
      submenu: [
        { name: "Services", to: "/departments" },
        { name: "Doctors", to: "/doctors" },
      ],
    },
    { name: "Gallery", to: "/gallery" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-slate-900/90 shadow-2xl border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col items-center gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-6">
            <img
              src={Logo}
              alt="Sushma Hospital"
              className="w-16 h-16 rounded-xl object-cover shadow-2xl border border-slate-600"
            />
            <span className="text-5xl font-extrabold text-white">
              Sushma{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Hospital
              </span>
            </span>
          </Link>

          {/* Menu + Buttons */}
          <div className="w-full flex items-center justify-between mt-3">

            {/* Desktop Menu */}
            <ul className="hidden lg:flex gap-10 text-white text-lg font-semibold">
              {menuItems.map((item, idx) =>
                item.submenu ? (
                  <li key={idx} className="relative group">
                    <span className="cursor-pointer hover:text-primary">
                      {item.name}
                    </span>
                    <ul className="absolute top-full left-0 bg-slate-900 rounded-md shadow-xl py-3 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all min-w-[200px]">
                      {item.submenu.map((sub, i) => (
                        <li key={i}>
                          <Link
                            to={sub.to}
                            className="block px-6 py-3 hover:bg-primary"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={idx}>
                    <Link to={item.to} className="hover:text-primary">
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>

            {/* Buttons */}
            <div className="flex items-center gap-5">
              <button
                onClick={() => modalRef.current.showModal()}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold"
              >
                Make Appointment
              </button>

              <Link
                to="/login"
                className="px-6 py-3 border-2 border-white rounded-xl text-white"
              >
                Admin
              </Link>

              <button
                className="lg:hidden text-white text-3xl"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden w-full bg-slate-900 border-t border-slate-700 mt-3 rounded-xl">
              <ul className="flex flex-col p-6 gap-4 text-white">
                {menuItems.map((item, idx) =>
                  item.submenu ? (
                    <li key={idx}>
                      <span className="font-bold">{item.name}</span>
                      <ul className="pl-4 mt-2">
                        {item.submenu.map((sub, i) => (
                          <li key={i}>
                            <Link
                              to={sub.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-2"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={idx}>
                      <Link
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2"
                      >
                        {item.name}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* APPOINTMENT MODAL */}
      <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle">
        <form
          onSubmit={handleSubmit}
          className="modal-box bg-white text-black rounded-2xl shadow-2xl max-w-2xl p-8 space-y-6"
        >
          <div className="text-center">
            <h3 className="text-4xl font-extrabold mb-2">
              Book Appointment
            </h3>
            <p className="text-slate-600">
              Fill in the details to schedule your visit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="patientName"
              placeholder="Patient Name"
              value={appointment.patientName}
              onChange={handleChange}
              required
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={appointment.phone}
              onChange={handleChange}
              required
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />

            <input
              name="email"
              placeholder="Email Address"
              value={appointment.email}
              onChange={handleChange}
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />

            <input
              name="department"
              placeholder="Department"
              value={appointment.department}
              onChange={handleChange}
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />

            <input
              name="doctor"
              placeholder="Doctor Name"
              value={appointment.doctor}
              onChange={handleChange}
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />

            <input
              type="date"
              name="date"
              value={appointment.date}
              onChange={handleChange}
              className="p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
            />
          </div>

          <textarea
            name="problem"
            placeholder="Describe your problem"
            value={appointment.problem}
            onChange={handleChange}
            rows="4"
            className="w-full p-3 rounded-lg bg-slate-100 border border-slate-300 focus:outline-none focus:border-primary"
          />

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => modalRef.current.close()}
              className="w-1/2 py-3 rounded-xl border border-slate-400 hover:bg-slate-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-1/2 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary font-bold hover:opacity-90 transition"
            >
              {loading ? "Booking..." : "Confirm Appointment"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default Navbar;
