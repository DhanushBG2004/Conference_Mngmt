import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="bg-[url('/src/images/bgimg.png')] bg-cover bg-center text-center py-10" style={{ height: "500px" }}>
      <h1 className="text-4xl font-bold text-white mt-16">Plan. Present. Participate</h1>
      <h1 className="text-4xl font-bold text-white mb-4">All in One Platform</h1>
      <p className="text-lg text-white mb-6 ">Streamline your events and registrations seamlessly.</p>
      <Link to="/register">
        <div className="flex justify-center space-x-4">
          <Link to="/register">
            <button className="bg-[#00EED0] text-white font-semibold px-5 py-2 rounded shadow-lg hover:text-[#02153d] transition-colors duration-300">
              Register Now
            </button>
          </Link>
          <Link to="/demo">
            <button className="bg-[#00EED0] text-white font-semibold px-5 py-2 rounded shadow-lg hover:text-[#02153d] transition-colors duration-300">
              Request a Demo
            </button>
          </Link>
        </div>

      </Link>
    </section>
  );
}

export default HeroSection;
