const express = require("express");
const Trip = require("../models/Trip");
const authMiddleware = require("../middleware/authMiddleware");
const { buildItinerary } = require("../services/tripPlannerService");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      locationType,
      state,
      destination,
      days,
      budget,
      interests,
      travelType,
      travelPreference
    } = req.body;

    if (
      !locationType ||
      !state ||
      !destination ||
      !days ||
      !budget ||
      !travelType ||
      !travelPreference
    ) {
      return res.status(400).json({
        message: "Please fill all required trip details."
      });
    }

    const cleanDestination = destination.trim();
    const cleanState = state.trim();

    const existingTrip = await Trip.findOne({
      userId: req.user.id,
      destination: {
        $regex: `^${cleanDestination}$`,
        $options: "i"
      },
      state: {
        $regex: `^${cleanState}$`,
        $options: "i"
      }
    });

    if (existingTrip) {
      return res.status(409).json({
        message: `${cleanDestination} trip is already saved.`
      });
    }

    const itineraryData = buildItinerary({
      destination: cleanDestination,
      days: Number(days),
      budget: Number(budget),
      interests: interests || [],
      travelType,
      travelPreference
    });

    const newTrip = new Trip({
      userId: req.user.id,
      locationType,
      state: cleanState,
      destination: cleanDestination,
      days: Number(days),
      budget: Number(budget),
      interests: interests || [],
      travelType,
      travelPreference,
      itinerary: itineraryData.itinerary
    });

    const savedTrip = await newTrip.save();

    res.status(201).json({
      message: "Trip plan generated and saved successfully!",
      trip: savedTrip
    });
  } catch (error) {
    console.error("Save Trip Error:", error);

    res.status(500).json({
      message: "Error generating trip plan",
      error: error.message
    });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const trips = await Trip.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Trips fetched successfully!",
      trips
    });
  } catch (error) {
    console.error("Fetch Trips Error:", error);

    res.status(500).json({
      message: "Error fetching trips",
      error: error.message
    });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    res.status(200).json({
      message: "Trip fetched successfully!",
      trip
    });
  } catch (error) {
    console.error("Trip Details Error:", error);

    res.status(500).json({
      message: "Error fetching trip",
      error: error.message
    });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const {
      destination,
      state,
      days,
      budget,
      interests,
      travelType,
      travelPreference
    } = req.body;

    if (
      !destination ||
      !state ||
      !days ||
      !budget ||
      !travelType ||
      !travelPreference
    ) {
      return res.status(400).json({
        message: "Please fill all required trip details."
      });
    }

    const cleanDestination = destination.trim();
    const cleanState = state.trim();

    const trip = await Trip.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    const itineraryData = buildItinerary({
      destination: cleanDestination,
      days: Number(days),
      budget: Number(budget),
      interests: interests || [],
      travelType,
      travelPreference
    });

    trip.locationType = trip.locationType || "state";
    trip.state = cleanState;
    trip.destination = cleanDestination;
    trip.days = Number(days);
    trip.budget = Number(budget);
    trip.interests = interests || [];
    trip.travelType = travelType;
    trip.travelPreference = travelPreference;
    trip.itinerary = itineraryData.itinerary;

    const updatedTrip = await trip.save();

    res.status(200).json({
      message: "Trip re-planned and updated successfully!",
      trip: updatedTrip
    });
  } catch (error) {
    console.error("Update Trip Error:", error);

    res.status(500).json({
      message: "Error updating trip",
      error: error.message
    });
  }
});

module.exports = router;