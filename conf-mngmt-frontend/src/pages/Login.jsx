import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // ✅ define this
  const navigate = useNavigate();         // ✅ define this

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg || "Invalid credentials");
      } else {
        alert("✅ Login successful!");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error");
    }
  };

  return (
    <div className="bg-[url('/src/images/bgimg.png')] bg-cover bg-center w-full h-screen flex items-center justify-center relative overflow-hidden">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Animated Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="relative z-10 p-8 max-w-md w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 text-white"
      >
        <h2 className="text-3xl font-bold text-[#00EED0] mb-6 text-center">Login to Confexia</h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <motion.input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />
          <motion.input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            whileFocus={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 focus:outline-none text-white placeholder-gray-400"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[#00EED0] text-[#02153d] py-2 rounded font-semibold hover:bg-[#00d6b5] transition"
          >
            Login
          </motion.button>
        </form>
      </motion.div>
    </div>
    
  );
}

export default Login;
