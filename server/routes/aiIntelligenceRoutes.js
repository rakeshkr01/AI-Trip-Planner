const express = require("express");
const router = express.Router();

const {
  analyzeVisit,
  findBestVisitTime,
  buildAlerts,
  replanItinerary
} = require("../services/aiIntelligenceService");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/analyze", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      date,
      hour,
      placeType = "tourist"
    } = req.query;

    if (!destination || !date || hour === undefined) {
      return res.status(400).json({
        success: false,
        message: "destination, date and hour are required."
      });
    }

    const analysis = await analyzeVisit({
      destination,
      date,
      hour: Number(hour),
      placeType
    });

    const alerts = buildAlerts(analysis);

    return res.json({
      success: true,
      analysis,
      alerts
    });
  } catch (error) {
    console.error("AI Intelligence Analyze Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to analyze visit conditions."
    });
  }
});

router.get("/best-time", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      date,
      placeType = "tourist",
      startHour = 8,
      endHour = 20
    } = req.query;

    if (!destination || !date) {
      return res.status(400).json({
        success: false,
        message: "destination and date are required."
      });
    }

    const result = await findBestVisitTime({
      destination,
      date,
      placeType,
      startHour: Number(startHour),
      endHour: Number(endHour)
    });

    return res.json({
      success: true,
      result
    });
  } catch (error) {
    console.error("AI Best Time Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to calculate best visit time."
    });
  }
});

router.post("/replan", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      date,
      itinerary,
      placeType = "tourist"
    } = req.body;

    if (!destination || !date || !Array.isArray(itinerary)) {
      return res.status(400).json({
        success: false,
        message: "destination, date and itinerary are required."
      });
    }

    const result = await replanItinerary({
      destination,
      date,
      itinerary,
      placeType
    });

    return res.json({
      success: true,
      message: "Trip itinerary analyzed and replanned successfully.",
      result
    });
  } catch (error) {
    console.error("AI Replanning Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to replan itinerary."
    });
  }
});

module.exports = router;
