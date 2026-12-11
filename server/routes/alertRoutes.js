const express = require("express");
const { analyzeTravelConditions } = require("../services/alertService");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      date,
      hour,
      placeType
    } = req.query;

    const result = await analyzeTravelConditions({
      destination,
      date,
      hour,
      placeType
    });

    res.status(200).json({
      success: true,
      message: "Weather and crowd alert generated successfully.",
      data: result
    });
  } catch (error) {
    console.error(
      "Travel alert error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to generate travel alert."
    });
  }
});

module.exports = router;