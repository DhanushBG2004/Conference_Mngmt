import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Dr. Harini Rao",
    role: "Dean, MIT",
    feedback: "Confexia streamlined our conference management beautifully. Highly intuitive!",
    image: "/src/images/Harini.jpg",
  },
  {
    name: "Dr. Richith R Kumar",
    role: "Pride Event Coordinator",
    feedback: "We saved hours of manual work. The platform is fast and reliable.",
    image: "/src/images/Richith.jpg",
  },
  {
    name: "Dr. Vishwanath S",
    role: "Data Scientist",
    feedback: "Confexia's analytics helped us understand attendee engagement like never before.",
    image: "/src/images/Nigga.jpg",
  },
];

function Testimonials() {
  return (
    <div className="bg-[#02153d] text-white py-16 px-4 md:px-20">
      <h2 className="text-4xl font-bold text-center text-[#00EED0] mb-12">
        What Our Users Say
      </h2>
      <div className="grid gap-10 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              scale: 1.03,
              rotateX: 4,
              rotateY: -4,
              boxShadow: "0px 0px 25px #00EED0",
            }}
            className="bg-white/10 p-6 rounded-xl border border-[#00EED0]/30 cursor-pointer transition duration-300"
          >
            <motion.img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-full object-cover border-2 border-[#00EED0] mb-4 mx-auto"
              whileHover={{ scale: 1.2, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            />

            <motion.p
              className="text-gray-200 italic text-center"
              whileHover={{ y: -5, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              "{item.feedback}"
            </motion.p>

            <motion.div
              className="mt-4 text-center"
              whileHover={{ y: 3 }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="font-semibold text-[#00EED0]">{item.name}</h4>
              <p className="text-sm text-blue-100">{item.role}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
