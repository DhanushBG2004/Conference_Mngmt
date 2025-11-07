import { useEffect, useState } from "react";

function ViewEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?.email) return;

    fetch(`/api/events/user/${user.email}`)
      .then((res) => res.json())
      .then((data) => setEvents(data.events))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="p-6 bg-[#02153d] text-white min-h-screen">
      <h1 className="text-3xl text-[#00EED0] font-bold mb-6">My Events</h1>

      {events.length === 0 ? (
        <p className="text-gray-300">No events found.</p>
      ) : (
        <ul className="space-y-4">
  {events.map((event, idx) => (
    <li
      key={idx}
      className="bg-white/10 p-4 rounded border border-[#00EED0]/20 flex flex-col md:flex-row justify-between items-center gap-4"
    >
      {/* Left: Event Info */}
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-[#00EED0]">{event.title}</h3>
        <p className="text-blue-200">
          {event.type} • {event.date}
        </p>
        <p className="text-gray-300 mt-2">{event.description}</p>
        <p className="mt-3 text-purple-300 flex items-center gap-2">
          👥 Expected Attendees:{" "}
          <span className="font-bold text-white">{event.attendees}</span>
        </p>
        <p className="mt-1 text-sm text-blue-100">
          👤 Speaker: <span className="font-medium">{event.speaker?.name || "N/A"}</span>
        </p>
      </div>

      {/* Right: Speaker Image */}
      {event.speaker?.photo && (
        <img
          src={event.speaker.photo}
          alt={event.speaker.name}
          className="w-24 h-24 rounded-full border-2 border-[#00EED0] object-cover"
        />
      )}
    </li>
  ))}
</ul>

      )}
    </div>
  );
}

export default ViewEvents;
