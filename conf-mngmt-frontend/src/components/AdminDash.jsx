import { motion } from "framer-motion";
import CustomerChart from "../components/CustomerChart";

function AdminDashboard() {
  const stats = [
    { label: "Total Conferences", value: 1280 },
    { label: "Registered Users", value: 50234 },
    { label: "Pending Requests", value: 37 },
  ];

  return (
    <div className="min-h-screen bg-[#02153d] text-white p-8">
      <h1 className="text-3xl font-bold text-[#00EED0] mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 60 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <p className="text-xl font-semibold text-[#00EED0]">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value.toLocaleString()}</p>
          </motion.div>
        ))}
      </div>

      {/* You can add charts, tables, or user management here */}
      <CustomerChart />
    </div>
  );
}

export default AdminDashboard;
