import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


function Dashboard() {
  const navigate = useNavigate();
  const stats = [
    { title: "Total Conferences", value: 12 },
    { title: "Registrations", value: 542 },
    { title: "Pending Approvals", value: 3 },
  ];

  const events = [
    { name: "Tech Summit 2025", date: "July 15" },
    { name: "AI Expo", date: "Aug 20" },
    { name: "Blockchain Conference", date: "Sept 10" },
    { name: "Cybersecurity Forum", date: "Oct 5" },
    { name: "Data Science Symposium", date: "Nov 12" },
    { name: "Cloud Computing Summit", date: "Dec 1" },
  ];

  const user = JSON.parse(localStorage.getItem("user")) || { name: "User", role: "user" };

  return (
    <div className="bg-[#02153d] text-white min-h-screen p-6">
      {/* Create Event Button */}
      <div className="mb-6 text-right">
        <button
          onClick={() => navigate("/create-event")}
          className="bg-[#00EED0] text-[#02153d] font-semibold px-5 py-2 rounded hover:bg-[#02a8a8] transition duration-300"
        >
          + Create Your Event
        </button>
      </div>
      
      {/* Welcome Banner */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="mb-8 flex items-center space-x-4"
      >
        <img
          src="/src/images/proficon.jpg"
          alt="Profile"
          className="w-14 h-14 rounded-full border-2 border-[#00EED0] object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold text-[#00EED0]">
            Welcome, {user.name || "User"}!
          </h1>
          <p className="text-gray-300">Manage your conferences and attendees efficiently.</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-[#00EED0]/10 border border-[#00EED0] p-5 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-[#00EED0]">{stat.title}</h2>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 p-6 rounded-xl border border-[#00EED0]/30 mb-10"
      >
        <h2 className="text-2xl font-semibold text-[#00EED0] mb-4">Upcoming Events</h2>
        <ul className="space-y-3">
          {events.map((event, index) => (
            <li key={index} className="flex justify-between border-b border-white/10 pb-2">
              <span>{event.name}</span>
              <span className="text-sm text-blue-200">{event.date}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Admin Only: Chart */}
      {user.role === "admin" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <CustomerChart />
        </motion.div>
      )}
    </div>
  );
}

export default Dashboard;
