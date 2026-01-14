import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navigation = [{ name: "Dashboard", to: "/admin" }];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AdminNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const notifCount = 3;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <Disclosure
      as="nav"
      className="bg-gradient-to-r from-pink-50 via-white to-pink-50 shadow-sm border-b border-pink-200"
    >
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex h-[110px] items-center justify-between"> {/* navbar height */}

              {/* LEFT: LOGO */}
              <div className="flex items-center gap-6">
                <span className="text-4xl">🏥</span> {/* bigger logo emoji */}
                <div>
                  <h1 className="text-2xl font-bold text-pink-600 leading-tight">Sushma Hospital</h1>
                </div>
              </div>

              {/* DESKTOP MENU */}
              <div className="hidden sm:flex items-center gap-6">

                {/* Navigation */}
                <div className="flex items-center gap-4">
                  {navigation.map((item) => {
                    const active = location.pathname === item.to;
                    return (
                      <Link
                        key={item.name}
                        to={item.to}
                        className={classNames(
                          active
                            ? "text-pink-600 bg-pink-100 rounded-lg"
                            : "text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-lg",
                          "px-5 py-3 text-base font-semibold transition"
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>

                {/* NOTIFICATION */}
                <button
                  aria-label="View notifications"
                  className="relative rounded-full p-3 text-gray-500 hover:bg-pink-100 hover:text-pink-600 transition"
                >
                  <BellIcon className="h-7 w-7" /> {/* slightly bigger */}
                  {notifCount > 0 && (
                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-pink-500 text-white text-[10px] font-semibold">
                      {notifCount}
                    </span>
                  )}
                </button>

                {/* PROFILE DROPDOWN */}
                <Menu as="div" className="relative">
                  <MenuButton className="flex items-center gap-3 rounded-full hover:bg-pink-100 px-3 py-2 transition">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
                      alt="Admin"
                      className="h-12 w-12 rounded-full border-2 border-pink-300 shadow-sm" // bigger profile pic
                    />
                    <div className="text-left hidden md:block">
                      <div className="text-sm md:text-base font-semibold text-pink-600">Admin</div>
                    </div>
                  </MenuButton>

                  <MenuItems className="absolute right-0 mt-3 w-56 rounded-2xl bg-pink-50 border border-pink-200 shadow-xl focus:outline-none z-50">
                    <MenuItem>
                      {({ active }) => (
                        <Link
                          to="/admin/profile"
                          className={classNames(
                            active && "bg-pink-100",
                            "block px-5 py-3 text-sm md:text-base text-pink-600 rounded-xl transition"
                          )}
                        >
                          Profile
                        </Link>
                      )}
                    </MenuItem>

                    <MenuItem>
                      {({ active }) => (
                        <Link
                          to="/admin/settings"
                          className={classNames(
                            active && "bg-pink-100",
                            "block px-5 py-3 text-sm md:text-base text-pink-600 rounded-xl transition"
                          )}
                        >
                          Settings
                        </Link>
                      )}
                    </MenuItem>

                    <MenuItem>
                      {({ active }) => (
                        <button
                          onClick={handleLogout}
                          className={classNames(
                            active && "bg-pink-100",
                            "block w-full text-left px-5 py-3 text-sm md:text-base text-red-500 rounded-xl transition"
                          )}
                        >
                          Logout
                        </button>
                      )}
                    </MenuItem>
                  </MenuItems>
                </Menu>
              </div>

              {/* MOBILE BUTTON */}
              <div className="sm:hidden">
                <DisclosureButton className="rounded-xl p-4 text-pink-600">
                  {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
                </DisclosureButton>
              </div>
            </div>
          </div>

          {/* MOBILE MENU */}
          <DisclosurePanel className="sm:hidden bg-pink-50 border-t border-pink-200">
            <div className="space-y-4 px-4 py-5">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
                  alt="Admin"
                  className="h-12 w-12 rounded-full border-2 border-pink-300 shadow-sm"
                />
                <div>
                  <div className="text-sm md:text-base font-semibold text-pink-600">Admin</div>
                </div>
              </div>

              <div className="pt-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.to}
                    className="block rounded-md px-4 py-3 text-base md:text-lg font-medium text-pink-600 hover:bg-pink-100"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-md px-4 py-3 text-left text-base md:text-lg font-medium text-red-500 hover:bg-pink-100"
                >
                  Logout
                </button>
              </div>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
