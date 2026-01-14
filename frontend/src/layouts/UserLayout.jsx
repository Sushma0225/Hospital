import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function UserLayout() {
  return (
    <>
      <Navbar />
      <main className="pt-24 lg:pt-44">
        <Outlet />
      </main>
      <Footer />
    </>
  );
} 

export default UserLayout;
