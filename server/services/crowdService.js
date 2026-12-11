const clamp = (value, min = 0, max = 100) =>
  Math.min(max, Math.max(min, value));

const profiles = {
  tourist: {
    label: "Tourist Place",
    base: 42,
    weekend: 24,
    peakMorning: 18,
    peakAfternoon: 24,
    peakEvening: 16
  },
  museum: {
    label: "Museum",
    base: 32,
    weekend: 18,
    peakMorning: 10,
    peakAfternoon: 22,
    peakEvening: 12
  },
  park: {
    label: "Park",
    base: 35,
    weekend: 22,
    peakMorning: 16,
    peakAfternoon: 18,
    peakEvening: 20
  },
  religious: {
    label: "Religious Place",
    base: 48,
    weekend: 20,
    peakMorning: 24,
    peakAfternoon: 12,
    peakEvening: 22
  },
  shopping: {
    label: "Shopping Area",
    base: 44,
    weekend: 26,
    peakMorning: 6,
    peakAfternoon: 18,
    peakEvening: 28
  },
  beach: {
    label: "Beach",
    base: 40,
    weekend: 25,
    peakMorning: 10,
    peakAfternoon: 26,
    peakEvening: 24
  }
};

const getProfile = (placeType = "tourist") =>
  profiles[String(placeType).toLowerCase()] || profiles.tourist;

const getSeasonAdjustment = (month) => {
  const seasonal = {
    1: 4,
    2: 2,
    3: 5,
    4: 0,
    5: -8,
    6: -12,
    7: -15,
    8: -14,
    9: -10,
    10: 6,
    11: 10,
    12: 14
  };

  return seasonal[month] ?? 0;
};

const getTimeAdjustment = (hour, profile) => {
  let adjustment = 0;

  if (hour >= 7 && hour <= 10) {
    adjustment += profile.peakMorning;
  }

  if (hour >= 11 && hour <= 15) {
    adjustment += profile.peakAfternoon;
  }

  if (hour >= 16 && hour <= 20) {
    adjustment += profile.peakEvening;
  }

  if (hour <= 6 || hour >= 21) {
    adjustment -= 18;
  }

  return adjustment;
};

const getWeekendAdjustment = (day, profile) => {
  if (day === 0 || day === 6) {
    return profile.weekend;
  }

  return 0;
};

const getCrowdStatus = (score) => {
  if (score >= 85) {
    return {
      level: "Very High",
      status: "Very Busy",
      recommendation:
        "This period is expected to be very busy. Consider another time or nearby alternative."
    };
  }

  if (score >= 70) {
    return {
      level: "High",
      status: "Busy",
      recommendation:
        "Crowd levels may be high. Consider the recommended visit window for a more comfortable visit."
    };
  }

  if (score >= 50) {
    return {
      level: "Moderate",
      status: "Manageable",
      recommendation:
        "Crowd levels are expected to be moderate. A quieter time may provide a better experience."
    };
  }

  if (score >= 30) {
    return {
      level: "Low",
      status: "Comfortable",
      recommendation:
        "Crowd conditions are expected to remain relatively comfortable for a visit."
    };
  }

  return {
    level: "Very Low",
    status: "Quiet",
    recommendation:
      "This period is expected to be relatively quiet and suitable for a relaxed visit."
  };
};

const predictCrowd = ({
  date,
  hour,
  placeType = "tourist"
}) => {
  const parsedDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Invalid crowd prediction date.");
  }

  const numericHour = Number(hour);

  if (
    !Number.isInteger(numericHour) ||
    numericHour < 0 ||
    numericHour > 23
  ) {
    throw new Error("Crowd prediction hour must be between 0 and 23.");
  }

  const profile = getProfile(placeType);
  const day = parsedDate.getDay();
  const month = parsedDate.getMonth() + 1;

  let score =
    profile.base +
    getWeekendAdjustment(day, profile) +
    getTimeAdjustment(numericHour, profile) +
    getSeasonAdjustment(month);

  if (month >= 10 && month <= 12) {
    score += 6;
  }

  if (numericHour >= 18 && numericHour <= 20) {
    score += 5;
  }

  score = Math.round(clamp(score));

  const result = getCrowdStatus(score);

  const confidence =
    score >= 70 || score <= 20
      ? "Medium"
      : "Low";

  return {
    available: true,
    source: "Historical-pattern baseline",
    model: "Rule-based crowd prediction baseline",
    placeType: profile.label,
    predictedOccupancy: score,
    level: result.level,
    status: result.status,
    confidence,
    recommendation: result.recommendation,
    input: {
      date,
      hour: numericHour,
      dayOfWeek: day,
      month,
      placeType
    }
  };
};

const getCrowdWindows = ({
  date,
  placeType = "tourist",
  startHour = 7,
  endHour = 21
}) => {
  const start = Math.max(0, Number(startHour));
  const end = Math.min(23, Number(endHour));

  const windows = [];

  for (let hour = start; hour <= end; hour += 1) {
    windows.push(
      predictCrowd({
        date,
        hour,
        placeType
      })
    );
  }

  return windows;
};

const getBestCrowdTime = ({
  date,
  placeType = "tourist",
  startHour = 7,
  endHour = 21
}) => {
  const windows = getCrowdWindows({
    date,
    placeType,
    startHour,
    endHour
  });

  return (
    windows.sort(
      (a, b) =>
        a.predictedOccupancy - b.predictedOccupancy
    )[0] || null
  );
};

module.exports = {
  predictCrowd,
  getCrowdWindows,
  getBestCrowdTime,
  profiles
};
