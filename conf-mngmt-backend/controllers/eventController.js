const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  try {
    const { title, type, description, date, createdBy, speaker, attendees } = req.body;

    const newEvent = new Event({ title, type, description, date, createdBy, speaker, attendees });
    await newEvent.save();

    res.status(201).json({ msg: "Event created successfully", event: newEvent });
  } catch (err) {
    console.error("Create Event Error:", err.message);
    res.status(500).json({ msg: "Server error while creating event" });
  }
};
// Get events by email (for "View My Events" page)
exports.getEventsByUser = async (req, res) => {
  const { email } = req.params;

  try {
    const events = await Event.find({ createdBy: email }).sort({ date: 1 });
    res.status(200).json({ events });
  } catch (err) {
    console.error("Get Events Error:", err.message);
    res.status(500).json({ msg: "Failed to fetch events" });
  }
};

