const {
  getWeatherForecast,
  getHourWeather
} = require("./weatherService");

const {
  predictCrowd
} = require("./crowdService");

const buildAlert = ({
  weather,
  crowd,
  destination,
  date,
  hour
}) => {
  const rainProbability = Number(
    weather?.precipitationProbability ?? 0
  );

  const weatherCode = Number(
    weather?.weatherCode ?? 0
  );

  const crowdLevel = String(
    crowd?.level || ""
  ).toLowerCase();

  const predictedOccupancy = Number(
    crowd?.predictedOccupancy ?? 0
  );

  if (
    weatherCode >= 95 ||
    rainProbability >= 80
  ) {
    return {
      type: "danger",
      title: "Weather Alert",
      status: "Not Recommended",
      message:
        "Weather conditions may affect outdoor activities.",
      recommendation:
        "Consider indoor activities or choose another visit time."
    };
  }

  if (
    crowdLevel === "high" ||
    predictedOccupancy >= 75
  ) {
    return {
      type: "warning",
      title: "Crowd Alert",
      status: "Busy",
      message:
        "The selected time is expected to be crowded.",
      recommendation:
        "Consider visiting during the recommended low-crowd window."
    };
  }

  if (
    rainProbability >= 50 ||
    crowdLevel === "moderate" ||
    predictedOccupancy >= 50
  ) {
    return {
      type: "attention",
      title: "Travel Alert",
      status: "Needs Planning",
      message:
        "Weather or crowd conditions may need some planning.",
      recommendation:
        "Keep your schedule flexible and check conditions before visiting."
    };
  }

  return {
    type: "good",
    title: "Good to Visit",
    status: "Recommended",
    message:
      "Weather and crowd conditions look suitable for sightseeing.",
    recommendation:
      "The selected time is suitable for planned activities."
  };
};

const analyzeTravelConditions = async ({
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
    Number.isNaN(numericHour) ||
    numericHour < 0 ||
    numericHour > 23
  ) {
    throw new Error(
      "Hour must be between 0 and 23."
    );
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

  const crowd = predictCrowd({
    date,
    hour: numericHour,
    placeType
  });

  const alert = buildAlert({
    weather,
    crowd,
    destination,
    date,
    hour: numericHour
  });

  return {
    destination,
    date,
    hour: numericHour,
    weather,
    crowd,
    alert
  };
};

module.exports = {
  analyzeTravelConditions
};