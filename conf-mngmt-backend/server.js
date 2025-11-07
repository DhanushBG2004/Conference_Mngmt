const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const authRoutes = require("./routes/auth"); // ✅ IMPORT AUTH ROUTES

dotenv.config();

const app = express();



app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); // ✅ MOUNT ROUTES
const eventRoutes = require("./routes/eventRoutes");
app.use("/api/events", eventRoutes);

// Optional root route test
app.get("/", (req, res) => {
  res.send("API is working");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
