const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  type: String,
  description: String,
  date: Date,
  createdBy: String,
  attendees: Number,
  speaker: {
    name: String,
    photo: String,
  },
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
