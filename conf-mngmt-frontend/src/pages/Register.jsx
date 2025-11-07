import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  setError("");

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.msg || "Something went wrong");
    } else {
      alert("✅ Registered successfully!");
      navigate("/login");
    }
  } 
  catch (err) {
    console.error("❌ Register error:", err);
    setError("Server error");
  }
  };


  return (
    <div className="bg-[url('/src/images/bgimg.png')] bg-cover bg-center w-full h-screen flex items-center justify-center relative overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Animated Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="relative z-10 p-8 max-w-md w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 text-white"
      >
        <h2 className="text-3xl font-bold text-[#00EED0] mb-6 text-center">Create an Account</h2>

        <form onSubmit={handleRegister} className="space-y-5">
          <motion.input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />
          <motion.input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />
          <motion.input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />
          <motion.input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[#00EED0] text-[#02153d] py-2 rounded font-semibold hover:bg-[#00d6b5] transition"
          >
            Register
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default Register;
