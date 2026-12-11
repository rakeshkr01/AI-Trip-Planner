const express = require("express");
const router = express.Router();

const Hotel = require("../models/Hotel");

// ==========================================
// GET ALL HOTELS
// ==========================================
router.get("/", async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      hotels,
    });
  } catch (error) {
    console.error("Get Hotels Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch hotels",
    });
  }
});

// ==========================================
// GET ACTIVE HOTELS
// ==========================================
router.get("/active", async (req, res) => {
  try {
    const hotels = await Hotel.find({
      status: "Active",
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      hotels,
    });
  } catch (error) {
    console.error("Get Active Hotels Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch active hotels",
    });
  }
});

// ==========================================
// ADD HOTEL
// ==========================================
router.post("/", async (req, res) => {
  try {
    const {
      name,
      location,
      state,
      pricePerNight,
      description,
      image,
      rating,
      status,
    } = req.body;

    if (!name || !location || !state || pricePerNight === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, location, state and price are required",
      });
    }

    const hotel = new Hotel({
      name,
      location,
      state,
      pricePerNight,
      description,
      image,
      rating,
      status: status || "Active",
    });

    await hotel.save();

    res.status(201).json({
      success: true,
      message: "Hotel added successfully",
      hotel,
    });
  } catch (error) {
    console.error("Add Hotel Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to add hotel",
    });
  }
});

// ==========================================
// UPDATE HOTEL
// ==========================================
router.put("/:id", async (req, res) => {
  try {
    const {
      name,
      location,
      state,
      pricePerNight,
      description,
      image,
      rating,
      status,
    } = req.body;

    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    if (name !== undefined) hotel.name = name;
    if (location !== undefined) hotel.location = location;
    if (state !== undefined) hotel.state = state;
    if (pricePerNight !== undefined)
      hotel.pricePerNight = pricePerNight;
    if (description !== undefined)
      hotel.description = description;
    if (image !== undefined) hotel.image = image;
    if (rating !== undefined) hotel.rating = rating;
    if (status !== undefined) hotel.status = status;

    await hotel.save();

    res.status(200).json({
      success: true,
      message: "Hotel updated successfully",
      hotel,
    });
  } catch (error) {
    console.error("Update Hotel Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update hotel",
    });
  }
});

// ==========================================
// DELETE HOTEL
// ==========================================
router.delete("/:id", async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    await Hotel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Hotel deleted successfully",
    });
  } catch (error) {
    console.error("Delete Hotel Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete hotel",
    });
  }
});

// ==========================================
// CHANGE HOTEL STATUS
// ==========================================
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const hotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Hotel marked as ${status}`,
      hotel,
    });
  } catch (error) {
    console.error("Change Hotel Status Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to change hotel status",
    });
  }
});

module.exports = router;