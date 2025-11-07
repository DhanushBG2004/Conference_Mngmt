import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function RegisterNowSection() {
  return (
    <section
      className="relative bg-[#02153d] py-20 px-6 text-white text-center overflow-hidden"
      style={{
        backgroundImage: `url('/src/images/gradientbg.gif')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay to improve contrast */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-[#00EED0] mb-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Don't Miss Out!
        </motion.h2>

        <motion.p
          className="text-lg text-blue-100 mb-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Join top speakers and attendees at the next big conference. Be part of the innovation!
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/register">
            <button className="bg-[#00EED0] text-[#02153d] font-semibold px-6 py-3 rounded-lg hover:bg-[#00c2b5] hover:text-white transition duration-300">
              Sign Up Today
            </button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default RegisterNowSection;
