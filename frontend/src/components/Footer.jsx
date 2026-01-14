import React from "react";

function Footer() {
  return (
    <>
      {/* TOP FOOTER */}
      <footer className="footer sm:grid sm:grid-cols-3 gap-10 bg-gray-900 text-gray-200 p-10">
        {/* Services */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-3">Services</h6>
          <a className="block link link-hover mb-1">Emergency Care</a>
          <a className="block link link-hover mb-1">Outpatient Services</a>
          <a className="block link link-hover mb-1">Diagnostic Services</a>
          <a className="block link link-hover mb-1">Pharmacy</a>
        </nav>

        {/* Hospital */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-3">Hospital</h6>
          <a className="block link link-hover mb-1">About Us</a>
          <a className="block link link-hover mb-1">Our Doctors</a>
          <a className="block link link-hover mb-1">Departments</a>
          <a className="block link link-hover mb-1">Contact Us</a>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="footer-title text-lg font-semibold mb-3">Legal</h6>
          <a className="block link link-hover mb-1">Privacy Policy</a>
          <a className="block link link-hover mb-1">Terms & Conditions</a>
          <a className="block link link-hover mb-1">Patient Rights</a>
        </nav>
      </footer>

      {/* BOTTOM FOOTER */}
      <footer className="bg-gray-900 text-gray-200 p-10 text-center">
        {/* Hospital Icon */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="mx-auto mb-3"
        >
          <path d="M12 2c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm1 14h-2v-3H8v-2h3V8h2v3h3v2h-3v3z" />
        </svg>

        <p className="font-bold mb-1">Sushma Hospital</p>
        <p className="mb-2">Compassion • Care • Trust</p>

        <p className="mb-4">© {new Date().getFullYear()} Sushma Hospital. All rights reserved.</p>

        {/* Social Media Links */}
        <div className="flex justify-center gap-6">
          {/* Twitter */}
          <a
            href="https://twitter.com/yourhospital"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.36a9.72 9.72 0 01-3.07 1.17A4.92 4.92 0 0016.07.36c-2.7 0-4.88 2.23-4.88 4.97 0 .39.04.77.13 1.13C7.69 6.32 4.07 4.4 1.64 1.3a4.82 4.82 0 00-.66 2.5c0 1.72.87 3.24 2.19 4.13a4.88 4.88 0 01-2.21-.61v.06c0 2.41 1.7 4.42 3.96 4.88a4.92 4.92 0 01-2.19.08c.62 1.96 2.44 3.38 4.6 3.42A9.88 9.88 0 010 19.54a13.92 13.92 0 007.55 2.22c9.05 0 14-7.73 14-14.44v-.66A9.93 9.93 0 0023 3z"/>
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="https://youtube.com/yourhospital"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184C18.403 3 12 3 12 3s-6.403 0-7.615.184C3.897 3.368 3 4.61 3 6.022v11.956c0 1.412.897 2.654 1.385 2.838C5.597 21 12 21 12 21s6.403 0 7.615-.184C20.103 20.632 21 19.39 21 17.978V6.022c0-1.412-.897-2.654-1.385-2.838zM10 15V9l5 3-5 3z"/>
            </svg>
          </a>

          {/* Facebook */}
          <a
            href="https://facebook.com/yourhospital"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12a10 10 0 10-11.6 9.87v-6.99H8.07V12h2.33V9.67c0-2.3 1.37-3.57 3.46-3.57.99 0 2.03.18 2.03.18v2.23h-1.14c-1.12 0-1.47.7-1.47 1.42V12h2.5l-.4 2.88h-2.1v6.99A10 10 0 0022 12z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/yourhospital"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.248 2.43.415a4.92 4.92 0 011.77 1.14c.52.52.895 1.18 1.14 1.77.167.46.36 1.26.415 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.248 1.97-.415 2.43a4.92 4.92 0 01-1.14 1.77 4.92 4.92 0 01-1.77 1.14c-.46.167-1.26.36-2.43.415-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.248-2.43-.415a4.92 4.92 0 01-1.77-1.14 4.92 4.92 0 01-1.14-1.77c-.167-.46-.36-1.26-.415-2.43C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.248-1.97.415-2.43a4.92 4.92 0 011.14-1.77 4.92 4.92 0 011.77-1.14c.46-.167 1.26-.36 2.43-.415C8.416 2.175 8.796 2.163 12 2.163zm0 4.838a5 5 0 110 10 5 5 0 010-10zm0 1.838a3.162 3.162 0 100 6.324 3.162 3.162 0 000-6.324zm6.406-.994a1.162 1.162 0 11-2.324 0 1.162 1.162 0 012.324 0z"/>
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
