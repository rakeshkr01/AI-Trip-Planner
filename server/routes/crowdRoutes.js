const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  predictCrowd,
  getBestCrowdTime
} = require("../services/crowdService");

const router = express.Router();

router.get("/", authMiddleware, (req, res) => {
  try {
    const {
      date,
      hour,
      placeType = "tourist"
    } = req.query;

    if (!date || hour === undefined) {
      return res.status(400).json({
        success: false,
        message: "Date and hour are required."
      });
    }

    const prediction = predictCrowd({
      date,
      hour: Number(hour),
      placeType
    });

    return res.status(200).json({
      success: true,
      prediction
    });
  } catch (error) {
    console.error("Crowd Prediction Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to predict crowd level."
    });
  }
});

router.get("/best-time", authMiddleware, (req, res) => {
  try {
    const {
      date,
      placeType = "tourist",
      startHour,
      endHour
    } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required."
      });
    }

    const bestTime = getBestCrowdTime({
      date,
      placeType,
      startHour: startHour === undefined ? 7 : Number(startHour),
      endHour: endHour === undefined ? 20 : Number(endHour)
    });

    return res.status(200).json({
      success: true,
      date,
      placeType,
      bestTime
    });
  } catch (error) {
    console.error("Best Crowd Time Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to calculate best crowd time."
    });
  }
});

module.exports = router;
