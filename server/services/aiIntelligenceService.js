const { getWeatherForecast, getHourWeather } = require("./weatherService");
const { predictCrowd } = require("./crowdService");

const getWeatherRisk = (weather) => {
  const rain = Number(weather?.precipitationProbability ?? 0);
  const code = Number(weather?.weatherCode ?? 0);

  if (code >= 95 || rain >= 80) {
    return {
      level: "High",
      score: 25,
      message: "Outdoor activities may need a schedule change."
    };
  }

  if (code >= 51 || rain >= 50) {
    return {
      level: "Moderate",
      score: 60,
      message: "Weather needs attention before outdoor activities."
    };
  }

  return {
    level: "Low",
    score: 95,
    message: "Weather conditions look suitable for planned activities."
  };
};

const getCrowdRisk = (crowd) => {
  const occupancy = Number(crowd?.predictedOccupancy ?? 0);
  const level = String(crowd?.level ?? "").toLowerCase();

  if (occupancy >= 80 || level === "high") {
    return {
      level: "High",
      score: 25,
      message: "The place may be highly crowded."
    };
  }

  if (occupancy >= 50 || level === "moderate") {
    return {
      level: "Moderate",
      score: 60,
      message: "Moderate crowd is expected."
    };
  }

  return {
    level: "Low",
    score: 95,
    message: "Crowd levels look comfortable."
  };
};

const analyzeVisit = async ({
  destination,
  date,
  hour,
  placeType = "tourist"
}) => {
  if (!destination) {
    throw new Error("Destination is required.");
  }

  if (!date) {
    throw new Error("Date is required.");
  }

  const numericHour = Number(hour);

  if (
    !Number.isInteger(numericHour) ||
    numericHour < 0 ||
    numericHour > 23
  ) {
    throw new Error("Valid hour between 0 and 23 is required.");
  }

  const forecast = await getWeatherForecast({
    destination,
    forecastDays: 7
  });

  const weather = getHourWeather(
    forecast,
    date,
    numericHour
  );

  if (!weather) {
    throw new Error("Weather data is unavailable for the selected date and hour.");
  }

  const crowd = predictCrowd({
    date,
    hour: numericHour,
    placeType
  });

  const weatherRisk = getWeatherRisk(weather);
  const crowdRisk = getCrowdRisk(crowd);

  const score = Math.round(
    weatherRisk.score * 0.55 +
    crowdRisk.score * 0.45
  );

  let status = "Good";
  let recommendation = "This looks like a suitable time to visit.";

  if (score < 50) {
    status = "Poor";
    recommendation =
      "Consider changing the visit time because weather or crowd conditions may be unfavorable.";
  } else if (score < 75) {
    status = "Moderate";
    recommendation =
      "You can visit, but consider checking conditions before starting the activity.";
  }

  return {
    destination,
    date,
    hour: numericHour,
    placeType,

    weather: {
      temperature: weather.temperature,
      precipitationProbability:
        weather.precipitationProbability,
      weatherCode: weather.weatherCode,
      risk: weatherRisk.level,
      score: weatherRisk.score,
      message: weatherRisk.message
    },

    crowd: {
      predictedOccupancy: crowd.predictedOccupancy,
      level: crowd.level,
      status: crowd.status,
      confidence: crowd.confidence,
      score: crowdRisk.score,
      message: crowdRisk.message
    },

    score,
    status,
    recommendation
  };
};

const findBestVisitTime = async ({
  destination,
  date,
  placeType = "tourist",
  startHour = 8,
  endHour = 20
}) => {
  if (!destination) {
    throw new Error("Destination is required.");
  }

  if (!date) {
    throw new Error("Date is required.");
  }

  const forecast = await getWeatherForecast({
    destination,
    forecastDays: 7
  });

  const results = [];

  for (let hour = startHour; hour <= endHour; hour++) {
    const weather = getHourWeather(
      forecast,
      date,
      hour
    );

    if (!weather) {
      continue;
    }

    const crowd = predictCrowd({
      date,
      hour,
      placeType
    });

    const weatherRisk = getWeatherRisk(weather);
    const crowdRisk = getCrowdRisk(crowd);

    const score = Math.round(
      weatherRisk.score * 0.55 +
      crowdRisk.score * 0.45
    );

    results.push({
      hour,
      score,
      temperature: weather.temperature,
      precipitationProbability:
        weather.precipitationProbability,
      weatherRisk: weatherRisk.level,
      crowdLevel: crowd.level,
      predictedOccupancy:
        crowd.predictedOccupancy
    });
  }

  if (results.length === 0) {
    throw new Error(
      "No suitable weather data is available for the selected date."
    );
  }

  results.sort((a, b) => b.score - a.score);

  const best = results[0];

  return {
    destination,
    date,
    placeType,

    bestTime: best.hour,
    score: best.score,

    temperature: best.temperature,
    precipitationProbability:
      best.precipitationProbability,

    weatherRisk: best.weatherRisk,
    crowdLevel: best.crowdLevel,
    predictedOccupancy:
      best.predictedOccupancy,

    alternatives: results.slice(1, 4)
  };
};

const buildAlerts = (analysis) => {
  const alerts = [];

  if (!analysis) {
    return [
      {
        type: "info",
        message: "No travel intelligence data available."
      }
    ];
  }

  if (analysis.weather?.risk === "High") {
    alerts.push({
      type: "weather",
      severity: "high",
      message:
        "High weather risk detected. Outdoor activities may need rescheduling."
    });
  } else if (analysis.weather?.risk === "Moderate") {
    alerts.push({
      type: "weather",
      severity: "moderate",
      message:
        "Moderate weather risk detected. Check weather conditions before travelling."
    });
  }

  if (analysis.crowd?.level === "High") {
    alerts.push({
      type: "crowd",
      severity: "high",
      message:
        "High crowd levels are expected. Consider visiting at another time."
    });
  } else if (analysis.crowd?.level === "Moderate") {
    alerts.push({
      type: "crowd",
      severity: "moderate",
      message:
        "Moderate crowd levels are expected."
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      type: "info",
      severity: "low",
      message:
        "No major travel intelligence issues detected."
    });
  }

  return alerts;
};

const replanItinerary = async ({
  destination,
  date,
  itinerary,
  placeType = "tourist"
}) => {
  if (!Array.isArray(itinerary) || itinerary.length === 0) {
    throw new Error("Itinerary must be a non-empty array.");
  }

  const updatedItinerary = [];

  for (const item of itinerary) {
    const hour = Number(item.hour);

    if (
      !Number.isInteger(hour) ||
      hour < 0 ||
      hour > 23
    ) {
      updatedItinerary.push(item);
      continue;
    }

    const analysis = await analyzeVisit({
      destination,
      date,
      hour,
      placeType
    });

    if (analysis.score >= 75) {
      updatedItinerary.push({
        ...item,
        recommended: true,
        intelligence: analysis
      });

      continue;
    }

    const best = await findBestVisitTime({
      destination,
      date,
      placeType
    });

    updatedItinerary.push({
      ...item,
      originalHour: hour,
      hour: best.bestTime,
      rescheduled: true,
      recommended: true,
      intelligence: {
        original: analysis,
        newTime: best
      }
    });
  }

  return {
    destination,
    date,
    itinerary: updatedItinerary
  };
};

module.exports = {
  analyzeVisit,
  findBestVisitTime,
  buildAlerts,
  replanItinerary
};