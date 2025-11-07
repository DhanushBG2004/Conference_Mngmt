// Updated CreateEvent.jsx with Speaker fields and attendee count
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function CreateEvent() {
  const [event, setEvent] = useState({
    title: "",
    type: "",
    description: "",
    date: "",
    attendees: 0,
    speaker: {
      name: "",
      photo: "",
    },
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "speakerName" || name === "speakerPhoto") {
      setEvent({
        ...event,
        speaker: {
          ...event.speaker,
          [name === "speakerName" ? "name" : "photo"]: value,
        },
      });
    } else {
      setEvent({ ...event, [name]: value });
    }
  };
  console.log("Event Payload:", event);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/events/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...event,
        createdBy: JSON.parse(localStorage.getItem("user"))?.email || "Anonymous",
      }),
    });

    const data = await res.json();

    if (res.ok) {
      console.log("✅ Event saved:", data);
      navigate("/event-success", { state: { event: data.event } });
    } else {
      alert(data.msg || "Failed to create event");
    }
  };

  return (
    <div className="min-h-screen bg-[#02153d] text-white flex flex-col md:flex-row items-center justify-center p-6 md:p-12">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-md border border-[#00EED0]/20 rounded-xl p-8 w-full md:w-1/2 max-w-xl mb-10 md:mb-0 shadow-lg"
      >
        <h2 className="text-3xl font-bold text-[#00EED0] mb-6 text-center">Create Your Event</h2>

        <input
          type="text"
          name="title"
          value={event.title}
          onChange={handleChange}
          placeholder="Event Title"
          required
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white placeholder-gray-400"
        />

        <select
          name="type"
          value={event.type}
          onChange={handleChange}
          required
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white"
        >
          <option value="">Select Event Type</option>
          <option value="Workshop">Workshop</option>
          <option value="Seminar">Seminar</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Paper Presentation">Paper Presentation</option>
        </select>

        <textarea
          name="description"
          value={event.description}
          onChange={handleChange}
          placeholder="Describe your event..."
          rows="4"
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white placeholder-gray-400"
        ></textarea>

        <input
          type="date"
          name="date"
          value={event.date}
          onChange={handleChange}
          required
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white"
        />

        <input
          type="number"
          name="attendees"
          value={event.attendees}
          onChange={handleChange}
          placeholder="Expected number of attendees"
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white"
        />

        <input
          type="text"
          name="speakerName"
          value={event.speaker.name}
          onChange={handleChange}
          placeholder="Speaker Name"
          className="w-full p-3 mb-4 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white"
        />

        <input
          type="text"
          name="speakerPhoto"
          value={event.speaker.photo}
          onChange={handleChange}
          placeholder="Speaker Photo URL"
          className="w-full p-3 mb-6 rounded bg-[#02153d]/80 border border-[#00EED0]/30 text-white"
        />

        <button
          type="submit"
          className="w-full bg-[#00EED0] text-[#02153d] py-2 rounded font-semibold hover:bg-[#02a8a8] transition"
        >
          Submit Event
        </button>
      </motion.form>

      <motion.div
        className="w-full md:w-1/2 flex justify-center"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/src/images/conf3d.png"
          alt="Event Illustration"
          className="w-full max-w-md"
        />
      </motion.div>
    </div>
  );
}

export default CreateEvent;
