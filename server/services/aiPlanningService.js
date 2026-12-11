const {
  buildItinerary
} = require("./tripPlannerService");

const {
  getWeatherForecast,
  getHourWeather,
  findBestVisitTime
} = require("./weatherService");

const analyzeCrowd = (crowdLevel) => {
  if (
    crowdLevel === null ||
    crowdLevel === undefined ||
    !Number.isFinite(Number(crowdLevel))
  ) {
    return {
      available: false,
      level: null,
      status: "Unavailable",
      message:
        "Crowd data source is not connected yet."
    };
  }

  const value = Math.min(
    100,
    Math.max(0, Number(crowdLevel))
  );

  if (value >= 80) {
    return {
      available: true,
      level: value,
      status: "High",
      message:
        "This place may be too crowded during the selected time."
    };
  }

  if (value >= 50) {
    return {
      available: true,
      level: value,
      status: "Moderate",
      message:
        "Crowd levels may be noticeable during the selected time."
    };
  }

  return {
    available: true,
    level: value,
    status: "Low",
    message:
      "Crowd conditions look relatively comfortable."
  };
};

const analyzeVisit = ({
  weather,
  crowd
}) => {
  const weatherBad =
    weather &&
    weather.suitability === "Not suitable";

  const crowdBad =
    crowd &&
    crowd.available &&
    Number(crowd.level) >= 80;

  const caution =
    weather?.suitability === "Use caution" ||
    (
      crowd?.available &&
      Number(crowd.level) >= 50
    );

  if (weatherBad || crowdBad) {
    return {
      status: "Avoid now",
      shouldReplan: true,
      message:
        "Current conditions are not suitable for the planned visit.",
      action:
        "Delay the visit or choose an alternative place."
    };
  }

  if (caution) {
    return {
      status: "Use caution",
      shouldReplan: false,
      message:
        "Conditions are acceptable but may not be ideal.",
      action:
        "Consider adjusting the visit time."
    };
  }

  return {
    status: "Good to go",
    shouldReplan: false,
    message:
      "Current conditions are suitable for the planned visit.",
    action:
      "Continue with the planned activity."
  };
};

const buildAIPlan = async ({
  destination,
  days,
  budget,
  interests = [],
  travelType,
  travelPreference
}) => {
  const itinerary = buildItinerary({
    destination,
    days,
    budget,
    interests,
    travelType,
    travelPreference
  });

  const weatherForecast =
    await getWeatherForecast({
      destination,
      forecastDays: Math.min(
        Number(days) || 7,
        16
      )
    });

  return {
    personalizedItinerary:
      itinerary.itinerary,

    preferences: {
      destination,
      days: Number(days),
      budget: Number(budget),
      interests,
      travelType,
      travelPreference
    },

    weather: {
      location: weatherForecast.location,
      timezone: weatherForecast.timezone,
      available: true
    }
  };
};

const analyzePlannedVisit = async ({
  destination,
  date,
  hour,
  activity,
  activityType = "outdoor",
  crowdLevel = null
}) => {
  const forecast =
    await getWeatherForecast({
      destination,
      forecastDays: 16
    });

  const weather =
    getHourWeather(
      forecast,
      date,
      Number(hour)
    );

  if (!weather) {
    throw new Error(
      "Weather forecast is not available for the selected date and time."
    );
  }

  const crowd =
    analyzeCrowd(crowdLevel);

  const decision =
    analyzeVisit({
      weather,
      crowd
    });

  const bestVisitTime =
    findBestVisitTime(
      forecast,
      date,
      7,
      20
    );

  const alertRequired =
    decision.status === "Avoid now" ||
    decision.status === "Use caution";

  return {
    activity,
    activityType,
    destination,
    date,
    hour: Number(hour),

    weather,

    crowd,

    visitDecision: decision,

    bestVisitTime: bestVisitTime
      ? {
          time: bestVisitTime.time,
          score: bestVisitTime.score,
          temperature:
            bestVisitTime.temperature,
          precipitationProbability:
            bestVisitTime.precipitationProbability,
          description:
            bestVisitTime.description
        }
      : null,

    alert: {
      required: alertRequired,
      message: alertRequired
        ? decision.message
        : "No immediate alert is required."
    },

    replanning: {
      required:
        decision.shouldReplan,
      reason:
        decision.shouldReplan
          ? decision.message
          : null
    }
  };
};

module.exports = {
  buildAIPlan,
  analyzePlannedVisit,
  analyzeCrowd
};