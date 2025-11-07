import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function EventSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const event = state?.event;

  return (
    <div className="bg-[#02153d] min-h-screen flex flex-col justify-center items-center text-white px-6 text-center">
      {/* Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="mb-6"
      >
        <img
          src="/images/Animation.gif" // Add your gif here
          alt="Success"
          className="w-36 h-36 mx-auto"
        />
      </motion.div>

      {/* Success Text */}
      <motion.h1
        className="text-4xl font-bold text-[#00EED0] mb-2"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Your Event is Live!
      </motion.h1>

      <motion.p
        className="text-blue-200 mb-8"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Thank you for using Confexia. You can now manage or promote your event.
      </motion.p>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => navigate("/myevents")}
          className="bg-[#00EED0] text-[#02153d] px-6 py-2 rounded hover:bg-[#02cfcf] transition font-semibold"
        >
          View My Events
        </button>
        <button
          onClick={() => navigate("/create-event")}
          className="bg-white/10 border border-[#00EED0] text-white px-6 py-2 rounded hover:bg-white/20 transition"
        >
          Create Another
        </button>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-white/10 border border-[#00EED0] text-white px-6 py-2 rounded hover:bg-white/20 transition"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default EventSuccess;
