import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function ThankYou() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen bg-[#02153d] text-white text-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.img
        src="/images/Animation.gif"
        alt="Thank You"
        className="w-36 h-36 mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
      />
      <motion.h1
        className="text-4xl font-bold text-[#00EED0] mb-2"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Thank You!
      </motion.h1>
      <motion.p
        className="text-blue-100 mb-6"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Your demo request has been received. We'll be in touch soon.
      </motion.p>

      <motion.button
        onClick={() => navigate("/")}
        whileTap={{ scale: 0.95 }}
        className="bg-[#00EED0] text-[#02153d] px-6 py-2 rounded-lg font-semibold hover:bg-[#00d6b5] transition"
      >
        Go to Home
      </motion.button>
    </motion.div>
  );
}

export default ThankYou;
