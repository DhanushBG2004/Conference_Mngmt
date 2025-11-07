const express = require("express");
const router = express.Router();
const { createEvent,getEventsByUser } = require("../controllers/eventController");

router.post("/create", createEvent);
router.get("/user/:email", getEventsByUser);

module.exports = router;
