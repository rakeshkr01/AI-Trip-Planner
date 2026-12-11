const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  buildAIPlan,
  analyzePlannedVisit
} = require("../services/aiPlanningService");

const {
  getWeatherForecast,
  getHourWeather,
  findBestVisitTime
} = require("../services/weatherService");

const router = express.Router();

router.get(
  "/weather",
  authMiddleware,
  async (req, res) => {
    try {
      const {
        destination,
        date,
        hour
      } = req.query;

      if (!destination) {
        return res.status(400).json({
          message:
            "Destination is required."
        });
      }

      const forecast =
        await getWeatherForecast({
          destination,
          forecastDays: 16
        });

      if (
        date !== undefined &&
        hour !== undefined
      ) {
        const weather =
          getHourWeather(
            forecast,
            date,
            Number(hour)
          );

        if (!weather) {
          return res.status(404).json({
            message:
              "Weather data not available for the selected time."
          });
        }

        return res.status(200).json({
          success: true,
          location:
            forecast.location,
          timezone:
            forecast.timezone,
          weather
        });
      }

      return res.status(200).json({
        success: true,
        location:
          forecast.location,
        timezone:
          forecast.timezone,
        hourly:
          forecast.hourly,
        units:
          forecast.units
      });
    } catch (error) {
      console.error(
        "AI Weather Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          "Unable to fetch weather data."
      });
    }
  }
);

router.get(
  "/best-visit-time",
  authMiddleware,
  async (req, res) => {
    try {
      const {
        destination,
        date,
        startHour,
        endHour
      } = req.query;

      if (!destination || !date) {
        return res.status(400).json({
          message:
            "Destination and date are required."
        });
      }

      const forecast =
        await getWeatherForecast({
          destination,
          forecastDays: 16
        });

      const bestTime =
        findBestVisitTime(
          forecast,
          date,
          Number(startHour) || 7,
          Number(endHour) || 20
        );

      return res.status(200).json({
        success: true,
        location:
          forecast.location,
        date,
        bestVisitTime:
          bestTime
      });
    } catch (error) {
      console.error(
        "Best Visit Time Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          "Unable to calculate best visit time."
      });
    }
  }
);

router.post(
  "/plan",
  authMiddleware,
  async (req, res) => {
    try {
      const {
        destination,
        days,
        budget,
        interests,
        travelType,
        travelPreference
      } = req.body;

      if (
        !destination ||
        !days ||
        !budget ||
        !travelType ||
        !travelPreference
      ) {
        return res.status(400).json({
          message:
            "All required planning details are needed."
        });
      }

      const plan =
        await buildAIPlan({
          destination:
            String(destination).trim(),
          days:
            Number(days),
          budget:
            Number(budget),
          interests:
            Array.isArray(interests)
              ? interests
              : [],
          travelType,
          travelPreference
        });

      return res.status(200).json({
        success: true,
        plan
      });
    } catch (error) {
      console.error(
        "AI Plan Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          "Unable to build AI plan."
      });
    }
  }
);

router.post(
  "/analyze-visit",
  authMiddleware,
  async (req, res) => {
    try {
      const {
        destination,
        date,
        hour,
        activity,
        activityType,
        crowdLevel
      } = req.body;

      if (
        !destination ||
        !date ||
        hour === undefined ||
        !activity
      ) {
        return res.status(400).json({
          message:
            "Destination, date, hour and activity are required."
        });
      }

      const result =
        await analyzePlannedVisit({
          destination:
            String(destination).trim(),
          date,
          hour:
            Number(hour),
          activity:
            String(activity).trim(),
          activityType:
            activityType || "outdoor",
          crowdLevel:
            crowdLevel === undefined ||
            crowdLevel === null
              ? null
              : Number(crowdLevel)
        });

      return res.status(200).json({
        success: true,
        result
      });
    } catch (error) {
      console.error(
        "AI Visit Analysis Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message ||
          "Unable to analyze planned visit."
      });
    }
  }
);

module.exports = router;