require("dotenv").config();

const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const tripRoutes = require("./routes/tripRoutes");
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const mapRoutes = require("./routes/mapRoutes");
const aiRoutes = require("./routes/aiRoutes");
const crowdRoutes = require("./routes/crowdRoutes");
const aiIntelligenceRoutes = require("./routes/aiIntelligenceRoutes");
const alertRoutes = require("./routes/alertRoutes");
const datasetHotelRoutes = require("./routes/datasetHotelRoutes");
const destinationRoutes = require("./routes/destinationRoutes");
const aiChatRoutes = require("./routes/aiChatRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/trips", tripRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/map", mapRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/ai/crowd", crowdRoutes);
app.use("/api/ai/intelligence", aiIntelligenceRoutes);
app.use("/api/ai/alerts", alertRoutes);
app.use("/api/dataset-hotels", datasetHotelRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/ai-chat", aiChatRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error);
  });

app.get("/", (req, res) => {
  res.send("AI Trip Planner Backend is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});