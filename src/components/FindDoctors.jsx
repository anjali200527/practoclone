import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Star, ArrowLeft, Search } from "lucide-react";
import doctorsData from "./doctors";
import Footer from "./Footer"; // Import your reusable component

const FindDoctors = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Main Content Container */}
      <div className="flex-grow p-6 md:p-12 max-w-6xl mx-auto w-full">
        {/* Navigation & Title */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-[#28328c] text-white px-4 py-2 rounded-lg hover:bg-[#1e2770] transition shadow-md"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <h1 className="text-3xl font-bold text-[#28328c]">
            Find Your Specialist
          </h1>
        </div>

        {/* Improved Search Bar */}
        <div className="relative mb-12">
          <input
            type="text"
            placeholder="Search by name, specialty, or condition..."
            className="w-full p-5 pl-14 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-700"
          />
          <Search className="absolute left-5 top-5 text-slate-400" size={24} />
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 gap-6">
          {doctorsData.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8 border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group"
            >
              {/* Doctor Image Container */}
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={doc.img}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-sm"></div>
              </div>

              {/* Details Section */}
              <div className="flex-grow text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-800">
                    {doc.name}
                  </h3>
                  <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide w-fit mx-auto md:mx-0">
                    Verified
                  </span>
                </div>

                <p className="text-blue-600 font-semibold mb-3">
                  {doc.spec} • {doc.exp} Experience
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-5 text-slate-500">
                  <span className="flex items-center gap-1.5 text-sm">
                    <MapPin size={16} className="text-rose-500" />{" "}
                    {doc.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-amber-500">
                    <Star size={16} fill="currentColor" /> {doc.rating} Rating
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="w-full md:w-auto">
                <button className="w-full md:w-auto bg-[#00bfa5] text-white font-bold px-10 py-4 rounded-2xl hover:bg-[#00a892] hover:-translate-y-1 transition-all shadow-lg shadow-teal-100">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- REUSABLE FOOTER --- */}
      <Footer />
    </div>
  );
};

export default FindDoctors;
