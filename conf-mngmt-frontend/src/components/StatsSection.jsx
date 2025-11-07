import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true });

  const stats = [
    { label: "Conferences Managed", value: 1200, suffix: "+" },
    { label: "Attendees Registered", value: 300000, suffix: "+" },
    { label: "Uptime", value: 99.9, suffix: "%" },
  ];

  return (
    <section ref={ref} className="bg-[#02153d] py-12 text-center">
      <h2 className="text-3xl font-bold text-white mb-8">Our Impact</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {stats.map((item, index) => (
          <div
            key={index}
            className="p-6 shadow-md rounded-3xl bg-[#02153d] border border-[#00EED0] hover:shadow-lg transition"
          >
            <p className="text-4xl font-bold text-[#00EED0]">
              {inView ? (
                <CountUp
                  end={item.value}
                  duration={2}
                  separator=","
                  suffix={item.suffix}
                />
              ) : (
                0
              )}
            </p>
            <p className="mt-2 text-blue-100">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;
