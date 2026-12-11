
const express = require("express");

const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please enter a destination name.",
        results: [],
      });
    }

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=in&limit=8&q=${encodeURIComponent(query)}`,
      {
        headers: {
          "User-Agent": "AITripPlanner/1.0",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      throw new Error(`Location service returned ${response.status}`);
    }

    const locations = await response.json();

    const results = locations.map((place) => ({
      id: place.place_id,
      name:
        place.name ||
        place.address?.city ||
        place.address?.town ||
        place.address?.state ||
        query,
      fullName: place.display_name,
      category: place.type || place.class || "location",
      latitude: Number(place.lat),
      longitude: Number(place.lon),
      address: place.display_name,
      mapUrl: `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=12/${place.lat}/${place.lon}`,
    }));

    return res.json({
      success: true,
      query,
      count: results.length,
      results,
      attribution: "© OpenStreetMap contributors",
    });
  } catch (error) {
    console.error("Destination search error:", error.message);

    return res.status(502).json({
      success: false,
      message:
        "Destination search service is unavailable. Please try again.",
      results: [],
    });
  }
});

module.exports = router;
