export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 p-6">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-pink-700">
              Admin Dashboard Overview
        </h1>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Welcome Card */}
        <div className="bg-white/70 backdrop-blur-lg border border-pink-200 rounded-3xl p-6 sm:p-8 mb-8 shadow-md hover:shadow-xl transition duration-300">
          <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-pink-600">
            Welcome back, Admin 👋
          </h2>
          <p className="text-pink-500 text-sm sm:text-base max-w-xl">
            Manage doctors, patients, appointments, and reports efficiently from one place.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          {/* Doctors */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-pink-200">
            <div className="flex items-center justify-between">
              <span className="text-4xl">🩺</span>
              <span className="text-sm text-pink-400 font-medium">Doctors</span>
            </div>
            <p className="text-3xl font-bold text-pink-600 mt-3">24</p>
          </div>

          {/* Patients */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-green-200">
            <div className="flex items-center justify-between">
              <span className="text-4xl">🧑‍⚕️</span>
              <span className="text-sm text-green-400 font-medium">Patients</span>
            </div>
            <p className="text-3xl font-bold text-green-500 mt-3">120</p>
          </div>

          {/* Appointments */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-purple-200">
            <div className="flex items-center justify-between">
              <span className="text-4xl">📅</span>
              <span className="text-sm text-purple-400 font-medium">Appointments</span>
            </div>
            <p className="text-3xl font-bold text-purple-500 mt-3">18</p>
          </div>

          {/* Reports */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-red-200">
            <div className="flex items-center justify-between">
              <span className="text-4xl">📄</span>
              <span className="text-sm text-red-400 font-medium">Pending Reports</span>
            </div>
            <p className="text-3xl font-bold text-red-500 mt-3">5</p>
          </div>

        </div>
      </div>
    </div>
  );
}
