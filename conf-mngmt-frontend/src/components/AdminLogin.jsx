import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // Basic credential check (replace with real auth in production)
    if (username === "admin" && password === "admin123") {
      navigate("/admin/dashboard"); // Redirect to admin dashboard
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="bg-[url('/src/images/bgimg.png')] bg-cover bg-center w-full h-screen flex items-center justify-center relative overflow-hidden">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Animated login card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="relative z-10 p-8 max-w-md w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 text-white"
      >
        <h2 className="text-3xl font-bold text-[#00EED0] mb-6 text-center">
          Admin Panel Login
        </h2>

        <form onSubmit={handleAdminLogin} className="space-y-5">
          <motion.input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            whileFocus={{ scale: 1.02 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white placeholder-gray-400 focus:outline-none"
          />
          <motion.input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            whileFocus={{ scale: 1.02 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white placeholder-gray-400 focus:outline-none"
          />

          <motion.button
            type="submit"
            whileTap={{ scale: 0.96 }}
            className="w-full bg-[#00EED0] text-[#02153d] font-semibold py-2 rounded hover:bg-[#00d6b5] transition"
          >
            Login as Admin
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminLogin;
