const express = require("express");
const router = express.Router();

const DatasetHotel = require("../models/DatasetHotel");

router.get("/", async (req, res) => {
  try {
    const hotels = await DatasetHotel.find()
      .sort({ property_name: 1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: hotels.length,
      hotels,
    });
  } catch (error) {
    console.error("Dataset Hotels Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dataset hotels",
    });
  }
});

router.get("/search", async (req, res) => {
  try {
    const { city, state, name } = req.query;

    const filter = {};

    if (city) {
      filter.city = {
        $regex: city,
        $options: "i",
      };
    }

    if (state) {
      filter.state = {
        $regex: state,
        $options: "i",
      };
    }

    if (name) {
      filter.property_name = {
        $regex: name,
        $options: "i",
      };
    }

    const hotels = await DatasetHotel.find(filter)
      .sort({ site_review_rating: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: hotels.length,
      hotels,
    });
  } catch (error) {
    console.error("Dataset Hotel Search Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to search dataset hotels",
    });
  }
});

module.exports = router;