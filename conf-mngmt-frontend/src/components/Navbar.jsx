import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        setUserName(parsedUser.name);
      } catch (err) {
        console.error("Error parsing user from localStorage:", err);
      }
    }
  }, []);

  return (
    <nav className="bg-[#02153d] p-4 text-white flex justify-between items-center">
      <div className="bg-[url('/src/images/confexia_logo.png')] w-24 h-8 bg-contain bg-no-repeat"></div>
      
      <div className="space-x-4 flex items-center">
        <Link to="/" className="px-3 py-1 rounded hover:bg-[#00EED0] hover:text-[#02153d] transition-colors duration-300">Home</Link>
        <Link to="/login" className="px-3 py-1 rounded hover:bg-[#00EED0] hover:text-[#02153d] transition-colors duration-300">Login</Link>
        <Link to="/admin" className="px-3 py-1 rounded hover:bg-[#00EED0] hover:text-[#02153d] transition-colors duration-300">Admin</Link>
        <Link to="/register" className="px-3 py-1 rounded hover:bg-[#00EED0] hover:text-[#02153d] transition-colors duration-300">Register</Link>
        <Link to="/dashboard" className="px-3 py-1 rounded hover:bg-[#00EED0] hover:text-[#02153d] transition-colors duration-300">Dashboard</Link>

        {/* 👤 Display user's name if logged in */}
        {userName && (
          <span className="ml-4 font-semibold text-[#00EED0]">
            Welcome, {userName}
          </span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
