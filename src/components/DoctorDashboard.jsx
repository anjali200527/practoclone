import React, { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Clock,
  Settings,
  Bell,
  Search,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Footer from "./Footer"; // Import your reusable Footer component

const DoctorDashboard = () => {
  // Mock data for appointments
  const [appointments] = useState([
    {
      id: 1,
      patient: "Arjun Mehta",
      time: "10:00 AM",
      type: "Video",
      status: "Confirmed",
    },
    {
      id: 2,
      patient: "Sita Sharma",
      time: "11:30 AM",
      type: "In-Clinic",
      status: "Pending",
    },
    {
      id: 3,
      patient: "Rahul Verma",
      time: "01:00 PM",
      type: "Video",
      status: "Confirmed",
    },
  ]);

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">
            Practo<span className="text-slate-800">Clone</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Overview"
            active
          />
          <NavItem icon={<Calendar size={20} />} label="Appointments" />
          <NavItem icon={<Users size={20} />} label="My Patients" />
          <NavItem icon={<Clock size={20} />} label="Schedule" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center p-2 space-x-3 bg-slate-100 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
              D
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Dr. Aman</p>
              <p className="text-xs text-slate-500">Cardiologist</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      {/* Added 'flex flex-col' to allow the footer to sit at the bottom */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={18} />
            </span>
            <input
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-md bg-slate-50 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Search patients, records..."
            />
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Bell size={20} />
            </button>
          </div>
        </header>

        {/* Content Wrapper: Added 'flex-grow' to push the footer down */}
        <div className="p-8 flex-grow">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Doctor Dashboard
          </h2>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Appointments"
              value="24"
              change="+12% from yesterday"
              color="text-blue-600"
            />
            <StatCard
              title="Pending Approvals"
              value="05"
              change="Needs attention"
              color="text-orange-500"
            />
            <StatCard
              title="Total Earnings"
              value="₹ 12,400"
              change="+₹2k this week"
              color="text-green-600"
            />
          </div>

          {/* Appointments Table */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">
                Today's Schedule
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-sm">
                    <th className="p-4 font-semibold">Patient Name</th>
                    <th className="p-4 font-semibold">Time Slot</th>
                    <th className="p-4 font-semibold">Type</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((appt) => (
                    <tr
                      key={appt.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-4 font-medium text-slate-700">
                        {appt.patient}
                      </td>
                      <td className="p-4 text-slate-600">{appt.time}</td>
                      <td className="p-4 text-xs">
                        <span
                          className={`px-2 py-1 rounded font-medium ${appt.type === "Video" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}
                        >
                          {appt.type}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">
                        {appt.status}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center space-x-2">
                          <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                            <CheckCircle size={18} />
                          </button>
                          <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                            <XCircle size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* --- ADDED FOOTER --- */}
        <Footer />
      </main>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const NavItem = ({ icon, label, active = false }) => (
  <a
    href="#"
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
      active
        ? "bg-blue-50 text-blue-600 font-semibold"
        : "text-slate-500 hover:bg-slate-100"
    }`}
  >
    {icon}
    <span>{label}</span>
  </a>
);

const StatCard = ({ title, value, change, color }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
      {title}
    </p>
    <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
    <p className="text-xs text-slate-400 mt-2">{change}</p>
  </div>
);

export default DoctorDashboard;
