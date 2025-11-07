import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DemoRequest() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
    isHuman: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.isHuman) {
      alert("Please confirm you are human.");
      return;
    }

    console.log("Demo request submitted:", form);
    // 👇 Navigate to thank you page
    navigate("/thank-you");
  };

  return (
    <div className="min-h-screen bg-[#02153d] flex items-center justify-center px-6 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between bg-white/10 backdrop-blur-lg text-white border border-white/20 rounded-xl shadow-xl w-full max-w-6xl">

        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-[#00EED0] mb-6">Request a Demo</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 placeholder-gray-400 text-white"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 placeholder-gray-400 text-white"
            />
            <input
              type="text"
              name="org"
              placeholder="Organization"
              value={form.org}
              onChange={handleChange}
              className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 placeholder-gray-400 text-white"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 rounded bg-[#02153d]/80 border border-[#00EED0]/30 placeholder-gray-400 text-white"
            ></textarea>

            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                name="isHuman"
                checked={form.isHuman}
                onChange={handleChange}
                className="accent-[#00EED0]"
              />
              <span>I am human</span>
            </label>

            <button
              type="submit"
              className="w-full bg-[#00EED0] text-[#02153d] font-semibold py-2 rounded hover:bg-[#00d6b5] transition"
            >
              Submit Request
            </button>
          </form>
        </div>

        {/* Right Side: Illustration */}
        <div className="w-full md:w-1/2 p-8 hidden md:flex justify-center items-center">
          <img
            src="src/images/demoillustartion.png"
            alt="Demo Illustration"
            className="w-full max-w-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default DemoRequest;
