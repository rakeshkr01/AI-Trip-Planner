import { useState } from "react";
import "../App.css";
import "./TripPlanner_weather.css";
import "./TripPlanner_alerts.css";


function TripPlanner() {
  const [locationPage, setLocationPage] = useState("main");
  const [locationType, setLocationType] = useState("");
  const [state, setState] = useState("");
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [interests, setInterests] = useState([]);
  const [travelType, setTravelType] = useState("");
  const [travelPreference, setTravelPreference] = useState("");

  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const [crowdData, setCrowdData] = useState(null);
  const [bestVisitData, setBestVisitData] = useState(null);
  const [intelligenceLoading, setIntelligenceLoading] = useState(false);
  const [intelligenceError, setIntelligenceError] = useState("");

  const states = [
    ["Andhra Pradesh", "", ["Tirupati", "Visakhapatnam", "Vijayawada", "Amaravati", "Araku Valley"]],
    ["Arunachal Pradesh", "", ["Tawang", "Itanagar", "Ziro", "Bomdila", "Dirang"]],
    ["Assam", "", ["Guwahati", "Kaziranga", "Majuli", "Jorhat", "Sivasagar"]],
    ["Bihar", "", ["Bodh Gaya", "Nalanda", "Rajgir", "Patna", "Vaishali"]],
    ["Chhattisgarh", "", ["Raipur", "Bastar", "Bilaspur", "Jagdalpur", "Chitrakote"]],
    ["Goa", "", ["North Goa", "South Goa", "Panaji", "Calangute", "Old Goa"]],
    ["Gujarat", "", ["Ahmedabad", "Dwarka", "Somnath", "Gir", "Kutch"]],
    ["Haryana", "", ["Gurugram", "Kurukshetra", "Panipat", "Faridabad", "Hisar"]],
    ["Himachal Pradesh", "", ["Manali", "Shimla", "Dharamshala", "Kasol", "Kullu"]],
    ["Jharkhand", "", ["Ranchi", "Deoghar", "Netarhat", "Hazaribagh", "Jamshedpur"]],
    ["Karnataka", "", ["Hampi", "Mysore", "Coorg", "Bengaluru", "Gokarna"]],
    ["Kerala", "", ["Munnar", "Alleppey", "Kochi", "Varkala", "Thekkady"]],
    ["Madhya Pradesh", "", ["Khajuraho", "Ujjain", "Gwalior", "Bhopal", "Indore"]],
    ["Maharashtra", "", ["Mumbai", "Pune", "Ajanta", "Ellora", "Mahabaleshwar"]],
    ["Manipur", "", ["Imphal", "Loktak Lake", "Ukhrul", "Moreh", "Andro"]],
    ["Meghalaya", "", ["Shillong", "Cherrapunji", "Mawlynnong", "Dawki", "Tura"]],
    ["Mizoram", "", ["Aizawl", "Lunglei", "Champhai", "Serchhip", "Reiek"]],
    ["Nagaland", "", ["Kohima", "Dimapur", "Dzukou Valley", "Mokokchung", "Mon"]],
    ["Odisha", "", ["Puri", "Konark", "Bhubaneswar", "Cuttack", "Chilika"]],
    ["Punjab", "", ["Amritsar", "Patiala", "Ludhiana", "Jalandhar", "Bathinda"]],
    ["Rajasthan", "", ["Jaipur", "Udaipur", "Jaisalmer", "Jodhpur", "Mount Abu"]],
    ["Sikkim", "", ["Gangtok", "Pelling", "Namchi", "Lachung", "Yuksom"]],
    ["Tamil Nadu", "", ["Chennai", "Madurai", "Ooty", "Kodaikanal", "Rameswaram"]],
    ["Telangana", "", ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"]],
    ["Tripura", "", ["Agartala", "Udaipur", "Unakoti", "Neermahal", "Jampui Hills"]],
    ["Uttar Pradesh", "", ["Agra", "Varanasi", "Ayodhya", "Lucknow", "Mathura"]],
    ["Uttarakhand", "", ["Rishikesh", "Nainital", "Haridwar", "Mussoorie", "Kedarnath"]],
    ["West Bengal", "", ["Kolkata", "Darjeeling", "Sundarbans", "Digha", "Kalimpong"]]
  ];

  const unionTerritories = [
    ["Delhi", "", ["New Delhi", "Red Fort", "India Gate", "Qutub Minar"]],
    ["Jammu & Kashmir", "", ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"]],
    ["Ladakh", "", ["Leh", "Nubra Valley", "Pangong Lake", "Khardung La"]],
    ["Puducherry", "", ["Puducherry", "Auroville", "Paradise Beach", "Promenade"]],
    ["Andaman & Nicobar Islands", "", ["Port Blair", "Havelock Island", "Neil Island", "Radhanagar Beach"]],
    ["Chandigarh", "", ["Rock Garden", "Sukhna Lake", "Rose Garden", "Capitol Complex"]],
    ["Dadra & Nagar Haveli and Daman & Diu", "", ["Daman", "Diu", "Silvassa", "Jampore Beach"]],
    ["Lakshadweep", "", ["Kavaratti", "Agatti", "Bangaram", "Minicoy"]]
  ];

  const interestList = [
    "Beach",
    "Food",
    "Adventure",
    "Nature",
    "Culture",
    "Historical Places",
    "Shopping",
    "Wildlife"
  ];

  const selectedList =
    locationPage === "states"
      ? states
      : locationPage === "uts"
        ? unionTerritories
        : [];

  const selectedLocation =
    locationType === "state"
      ? states.find((item) => item[0] === state)
      : unionTerritories.find((item) => item[0] === state);

  const selectLocation = (item, type) => {
    setState(item[0]);
    setLocationType(type);
    setDestination("");
    setWeatherData(null);
    setWeatherError("");
    setCrowdData(null);
    setBestVisitData(null);
    setIntelligenceError("");
    setLocationPage("form");
  };

  const handleInterestChange = (interest) => {
    setInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const handleDestinationChange = (value) => {
    setDestination(value);
    setWeatherData(null);
    setWeatherError("");
    setCrowdData(null);
    setBestVisitData(null);
    setIntelligenceError("");
  };

  const getSafeString = (value, fallback = "") => {
    if (typeof value === "string") return value;
    if (typeof value === "number" || typeof value === "boolean") {
      return String(value);
    }
    return fallback;
  };

  const normalizeCrowdData = (result) => {
    const source =
      result?.prediction &&
        typeof result.prediction === "object" &&
        !Array.isArray(result.prediction)
        ? result.prediction
        : result?.data?.prediction &&
          typeof result.data.prediction === "object" &&
          !Array.isArray(result.data.prediction)
          ? result.data.prediction
          : result?.data &&
            typeof result.data === "object" &&
            !Array.isArray(result.data)
            ? result.data
            : result;

    return {
      predictedOccupancy: Number(
        source?.predictedOccupancy ??
        source?.occupancy ??
        source?.score ??
        NaN
      ),
      level: getSafeString(
        source?.level ??
        source?.crowdLevel ??
        source?.status,
        "Unavailable"
      ),
      recommendation: getSafeString(
        source?.recommendation ??
        source?.message,
        "Review the predicted crowd level before finalizing your visit."
      ),
      confidence: getSafeString(source?.confidence, ""),
      input:
        source?.input &&
          typeof source.input === "object"
          ? source.input
          : null
    };
  };

  const normalizeBestVisitData = (result) => {
    const source =
      result?.bestTime &&
        typeof result.bestTime === "object" &&
        !Array.isArray(result.bestTime)
        ? result.bestTime
        : result?.data?.bestTime &&
          typeof result.data.bestTime === "object" &&
          !Array.isArray(result.data.bestTime)
          ? result.data.bestTime
          : result?.data &&
            typeof result.data === "object" &&
            !Array.isArray(result.data)
            ? result.data
            : result;

    const hour =
      source?.input?.hour ??
      source?.hour ??
      source?.recommendedHour ??
      source?.bestHour;

    return {
      hour: Number.isFinite(Number(hour))
        ? Number(hour)
        : null,
      message: getSafeString(
        source?.message ??
        source?.recommendation,
        "Lowest estimated crowd period."
      ),
      recommendation: getSafeString(
        source?.recommendation,
        ""
      )
    };
  };

  const analyzeWeather = async () => {
    if (!destination) {
      setWeatherError("Please select a destination first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setWeatherError("Please login first.");
      return;
    }

    try {
      setWeatherLoading(true);
      setWeatherError("");

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/weather?destination=" +
        encodeURIComponent(destination),
        {
          method: "GET",
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Unable to load weather prediction."
        );
      }

      setWeatherData(data);
    } catch (error) {
      console.error("Weather prediction error:", error);
      setWeatherData(null);
      setWeatherError(
        error.message || "Unable to load weather prediction."
      );
    } finally {
      setWeatherLoading(false);
    }
  };

  const analyzeIntelligence = async () => {
    if (!destination) {
      setIntelligenceError("Please select a destination first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setIntelligenceError("Please login first.");
      return;
    }

    try {
      setIntelligenceLoading(true);
      setIntelligenceError("");

      const headers = {
        Authorization: "Bearer " + token
      };

      const today = new Date();
      const date = today.toISOString().split("T")[0];
      const hour = today.getHours();

      const crowdUrl =
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/crowd?date=" +
        encodeURIComponent(date) +
        "&hour=" +
        encodeURIComponent(hour) +
        "&placeType=tourist";

      const bestTimeUrl =
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/crowd/best-time?date=" +
        encodeURIComponent(date) +
        "&placeType=tourist";

      const [crowdResponse, bestTimeResponse] =
        await Promise.all([
          fetch(crowdUrl, {
            method: "GET",
            headers
          }),
          fetch(bestTimeUrl, {
            method: "GET",
            headers
          })
        ]);

      const crowdResult = await crowdResponse.json();
      const bestTimeResult = await bestTimeResponse.json();

      if (!crowdResponse.ok || !crowdResult?.success) {
        throw new Error(
          crowdResult?.message ||
          "Unable to load crowd prediction."
        );
      }

      if (!bestTimeResponse.ok || !bestTimeResult?.success) {
        throw new Error(
          bestTimeResult?.message ||
          "Unable to calculate best visit time."
        );
      }

      setCrowdData(normalizeCrowdData(crowdResult));
      setBestVisitData(normalizeBestVisitData(bestTimeResult));
    } catch (error) {
      console.error("AI intelligence error:", error);
      setCrowdData(null);
      setBestVisitData(null);
      setIntelligenceError(
        error.message ||
        "Unable to load AI travel intelligence."
      );
    } finally {
      setIntelligenceLoading(false);
    }
  };

  const getCrowdScore = () => {
    const score = Number(crowdData?.predictedOccupancy);
    return Number.isFinite(score)
      ? Math.max(0, Math.min(100, score))
      : null;
  };

  const getCrowdLevel = () => {
    return getSafeString(crowdData?.level, "Unavailable");
  };

  const formatHour = (hour) => {
    const numericHour = Number(hour);

    if (
      !Number.isFinite(numericHour) ||
      numericHour < 0 ||
      numericHour > 23
    ) {
      return "Unavailable";
    }

    const period = numericHour >= 12 ? "PM" : "AM";
    const displayHour = numericHour % 12 || 12;

    return `${displayHour}:00 ${period}`;
  };

  const getBestVisitHour = () => {
    return formatHour(bestVisitData?.hour);
  };

  const getCrowdRecommendation = () => {
    return getSafeString(
      crowdData?.recommendation,
      "Review the predicted crowd level before finalizing your visit."
    );
  };

  const getBestVisitMessage = () => {
    return getSafeString(
      bestVisitData?.message,
      "Lowest estimated crowd period."
    );
  };

  const buildTravelAlerts = () => {
    const alerts = [];

    const rainProbability = Number(
      weatherData?.hourly?.precipitation_probability?.[0] ?? 0
    );

    const weatherCode = Number(
      weatherData?.hourly?.weather_code?.[0] ?? 0
    );

    const crowdScore = getCrowdScore();
    const crowdLevel = getCrowdLevel().toLowerCase();

    if (
      weatherData &&
      (weatherCode >= 95 || rainProbability >= 80)
    ) {
      alerts.push({
        type: "danger",
        label: "WEATHER ALERT",
        title: "Outdoor activities need attention",
        message:
          "High rain probability or severe weather is predicted for the current period.",
        action:
          "Review the forecast and consider moving outdoor activities to a safer time."
      });
    } else if (
      weatherData &&
      (rainProbability >= 50 || weatherCode >= 51)
    ) {
      alerts.push({
        type: "warning",
        label: "WEATHER ALERT",
        title: "Weather may affect your plan",
        message:
          "Rain or unsettled weather is possible during the current period.",
        action:
          "Keep outdoor activities flexible and review the forecast before leaving."
      });
    }

    if (
      crowdData &&
      (crowdLevel === "very high" ||
        crowdLevel === "high" ||
        (crowdScore !== null && crowdScore >= 75))
    ) {
      alerts.push({
        type: "warning",
        label: "CROWD ALERT",
        title: "The destination may be busy",
        message:
          "The predicted crowd level is high for the selected period.",
        action:
          bestVisitData
            ? `Consider visiting around ${getBestVisitHour()} instead.`
            : "Consider visiting during the recommended lower-crowd period."
      });
    } else if (
      crowdData &&
      (crowdLevel === "moderate" ||
        (crowdScore !== null && crowdScore >= 50))
    ) {
      alerts.push({
        type: "attention",
        label: "CROWD NOTICE",
        title: "Moderate crowd expected",
        message:
          "The destination may have noticeable visitor activity.",
        action:
          bestVisitData
            ? `A lower-crowd period is around ${getBestVisitHour()}.`
            : "Review the crowd recommendation before finalizing the visit."
      });
    }

    if (
      weatherData &&
      crowdData &&
      (weatherCode >= 95 ||
        rainProbability >= 80) &&
      (crowdLevel === "very high" ||
        crowdLevel === "high" ||
        (crowdScore !== null && crowdScore >= 75))
    ) {
      alerts.push({
        type: "danger",
        label: "TRAVEL ALERT",
        title: "Weather and crowd conditions are unfavorable",
        message:
          "Both weather risk and crowd pressure are high at the same time.",
        action:
          bestVisitData
            ? `Use the recommended visit window around ${getBestVisitHour()} before finalizing your plan.`
            : "Re-analyze the destination before finalizing your itinerary."
      });
    }

    if (
      weatherData &&
      crowdData &&
      alerts.length === 0
    ) {
      alerts.push({
        type: "good",
        label: "TRAVEL STATUS",
        title: "No major travel alerts",
        message:
          "The current weather and crowd prediction do not show a major warning.",
        action:
          bestVisitData
            ? `Recommended lower-crowd period: ${getBestVisitHour()}.`
            : "Conditions currently look suitable for sightseeing."
      });
    }

    return alerts;
  };

  const getIntelligenceAlert = () => {
    const alerts = buildTravelAlerts();

    if (!weatherData || !crowdData) {
      return {
        type: "attention",
        title: "Analysis Incomplete",
        message:
          "Weather and crowd analysis must both be available before making a visit recommendation."
      };
    }

    if (alerts.some((item) => item.type === "danger")) {
      return {
        type: "danger",
        title: "Travel Alert",
        message:
          "Current weather and crowd conditions need attention before visiting."
      };
    }

    if (alerts.some((item) => item.type === "warning")) {
      return {
        type: "warning",
        title: "Travel Alert",
        message:
          "One or more conditions may affect your sightseeing plan."
      };
    }

    if (alerts.some((item) => item.type === "attention")) {
      return {
        type: "attention",
        title: "Travel Notice",
        message:
          "Some planning is recommended before visiting."
      };
    }

    return {
      type: "good",
      title: "Good to Visit",
      message:
        "Weather and crowd conditions are suitable for sightseeing."
    };
  };

  const getWeatherDescription = (code) => {
    const map = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Fog",
      51: "Light drizzle",
      53: "Drizzle",
      55: "Dense drizzle",
      56: "Freezing drizzle",
      57: "Freezing drizzle",
      61: "Light rain",
      63: "Moderate rain",
      65: "Heavy rain",
      66: "Freezing rain",
      67: "Freezing rain",
      71: "Light snow",
      73: "Snow",
      75: "Heavy snow",
      77: "Snow grains",
      80: "Rain showers",
      81: "Rain showers",
      82: "Heavy rain showers",
      85: "Snow showers",
      86: "Heavy snow showers",
      95: "Thunderstorm",
      96: "Thunderstorm",
      99: "Thunderstorm"
    };

    return map[Number(code)] || "Weather condition";
  };

  const getWeatherStatus = (probability, weatherCode) => {
    const rainProbability = Number(probability || 0);
    const code = Number(weatherCode || 0);

    if (rainProbability >= 80 || code >= 95) {
      return {
        label: "High weather risk",
        className: "weather-status-danger",
        message:
          "Outdoor activities may need schedule changes."
      };
    }

    if (rainProbability >= 50 || code >= 51) {
      return {
        label: "Weather needs attention",
        className: "weather-status-warning",
        message:
          "Keep your schedule flexible and review the forecast before visiting outdoor places."
      };
    }

    return {
      label: "Weather looks favorable",
      className: "weather-status-good",
      message:
        "Current forecast looks suitable for planned activities."
    };
  };

  const getDailyWeather = () => {
    const hourly = weatherData?.hourly;

    if (!hourly?.time || !Array.isArray(hourly.time)) {
      return [];
    }

    const result = [];
    const seenDates = new Set();

    hourly.time.forEach((time, index) => {
      const date = time.split("T")[0];

      if (time.endsWith("12:00") && !seenDates.has(date)) {
        seenDates.add(date);

        result.push({
          date,
          temperature: Number(
            hourly.temperature_2m?.[index] ?? 0
          ),
          precipitationProbability: Number(
            hourly.precipitation_probability?.[index] ?? 0
          ),
          weatherCode: Number(
            hourly.weather_code?.[index] ?? 0
          )
        });
      }
    });

    return result.slice(0, 5);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !state ||
      !destination ||
      !days ||
      !budget ||
      !travelType ||
      !travelPreference
    ) {
      alert("Please fill all required trip details.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/trips",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
          },
          body: JSON.stringify({
            locationType,
            state,
            destination,
            days: Number(days),
            budget: Number(budget),
            interests,
            travelType,
            travelPreference
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data?.message || "Failed to generate trip plan."
        );
        return;
      }

      await analyzeWeather();
      await analyzeIntelligence();

      alert("Trip plan generated and saved successfully.");
      console.log(data);
    } catch (error) {
      console.error("Trip planner error:", error);
      alert("Backend server se connection nahi ho raha.");
    }
  };

  if (locationPage === "main") {
    return (
      <div className="trip-planner-page">
        <div className="location-choice-page">
          <button
            type="button"
            className="back-btn"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            ← Back to Home
          </button>

          <div className="location-header">
            <h1>Plan Your Trip</h1>
            <p>Where do you want to explore?</p>
          </div>

          <div className="location-choice-grid">
            <button
              className="location-type-card"
              onClick={() => setLocationPage("states")}
            >
              <div className="location-type-icon">IN</div>
              <h2>States</h2>
              <p>
                Explore beautiful destinations across Indian states.
              </p>
              <span>Explore States →</span>
            </button>

            <button
              className="location-type-card"
              onClick={() => setLocationPage("uts")}
            >
              <div className="location-type-icon">UT</div>
              <h2>Union Territories</h2>
              <p>
                Discover amazing destinations across India's UTs.
              </p>
              <span>Explore Union Territories →</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (locationPage === "states" || locationPage === "uts") {
    return (
      <div className="trip-planner-page">
        <div className="location-selection-page">
          <button
            className="back-btn"
            onClick={() => setLocationPage("main")}
          >
            ← Back
          </button>

          <div className="selection-header">
            <div className="selection-icon">
              {locationPage === "states" ? "ST" : "UT"}
            </div>

            <h1>
              {locationPage === "states"
                ? "Explore Indian States"
                : "Explore Union Territories"}
            </h1>

            <p>
              Select a location to continue planning your trip.
            </p>
          </div>

          <div className="location-selection-grid">
            {selectedList.map((item) => (
              <button
                key={item[0]}
                className="beautiful-location-card"
                onClick={() =>
                  selectLocation(
                    item,
                    locationPage === "states"
                      ? "state"
                      : "ut"
                  )
                }
              >
                <span className="beautiful-location-content">
                  <strong>{item[0]}</strong>
                  <small>
                    {item[2].slice(0, 3).join(" • ")}
                  </small>
                </span>

                <span className="beautiful-location-arrow">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const dailyWeather = getDailyWeather();

  const currentWeatherStatus = weatherData
    ? getWeatherStatus(
      weatherData.hourly?.precipitation_probability?.[0],
      weatherData.hourly?.weather_code?.[0]
    )
    : null;

  const intelligenceAlert = getIntelligenceAlert();
  const crowdScore = getCrowdScore();
  const travelAlerts = buildTravelAlerts();

  return (
    <div className="trip-planner-page">
      <div className="trip-planner-container">
        <button
          className="back-btn form-back"
          onClick={() =>
            setLocationPage(
              locationType === "ut" ? "uts" : "states"
            )
          }
        >
          ← Change Location
        </button>

        <h1>Plan Your Trip</h1>

        <p>
          Planning your trip to <strong>{state}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <label>Where do you want to go?</label>

          <select
            value={destination}
            onChange={(event) =>
              handleDestinationChange(event.target.value)
            }
          >
            <option value="">Select your destination</option>

            {selectedLocation &&
              selectedLocation[2].map((place) => (
                <option value={place} key={place}>
                  {place}
                </option>
              ))}
          </select>

          <button
            type="button"
            className="weather-analysis-button"
            onClick={analyzeWeather}
            disabled={!destination || weatherLoading}
          >
            {weatherLoading
              ? "Analyzing Weather..."
              : "Analyze Weather"}
          </button>

          {weatherError && (
            <div className="weather-error">{weatherError}</div>
          )}

          {weatherData && (
            <section className="weather-prediction-panel">
              <div className="weather-panel-header">
                <div>
                  <span className="weather-panel-label">
                    WEATHER FORECAST
                  </span>

                  <h2>
                    {weatherData.location?.name || destination}
                  </h2>

                  <p>
                    {weatherData.location?.state
                      ? weatherData.location.state + " · "
                      : ""}
                    {weatherData.timezone || "Local forecast"}
                  </p>
                </div>

                {currentWeatherStatus && (
                  <span
                    className={
                      "weather-status " +
                      currentWeatherStatus.className
                    }
                  >
                    {currentWeatherStatus.label}
                  </span>
                )}
              </div>

              {currentWeatherStatus && (
                <div className="weather-intelligence">
                  <strong>{currentWeatherStatus.message}</strong>
                </div>
              )}

              <div className="weather-days">
                {dailyWeather.map((day) => (
                  <div className="weather-day-card" key={day.date}>
                    <span>
                      {new Date(
                        day.date + "T12:00:00"
                      ).toLocaleDateString("en-IN", {
                        weekday: "short"
                      })}
                    </span>

                    <strong>
                      {Math.round(day.temperature)}°
                    </strong>

                    <small>
                      {getWeatherDescription(day.weatherCode)}
                    </small>

                    <em>
                      {Math.round(
                        day.precipitationProbability
                      )}
                      % rain
                    </em>
                  </div>
                ))}
              </div>
            </section>
          )}

          <button
            type="button"
            className="intelligence-analysis-button"
            onClick={analyzeIntelligence}
            disabled={!destination || intelligenceLoading}
          >
            {intelligenceLoading
              ? "Analyzing Weather & Crowd..."
              : "Analyze Weather & Crowd"}
          </button>

          {intelligenceError && (
            <div className="intelligence-error">
              {intelligenceError}
            </div>
          )}

          {(crowdData || bestVisitData) && (
            <section className="ai-intelligence-panel">
              <div className="intelligence-header">
                <div>
                  <span className="intelligence-label">
                    TRAVEL INTELLIGENCE
                  </span>

                  <h2>{destination}</h2>

                  <p>
                    Weather, crowd and visit-time analysis
                  </p>
                </div>

                <span className="intelligence-live">
                  ANALYSIS
                </span>
              </div>

              <div className="intelligence-grid">
                <div className="intelligence-card">
                  <span className="intelligence-card-icon">
                    CROWD
                  </span>

                  <span className="intelligence-card-label">
                    Crowd Prediction
                  </span>

                  <strong>
                    {crowdScore !== null ? crowdScore : "—"}
                    /100
                  </strong>

                  <small>{getCrowdLevel()}</small>
                </div>

                <div className="intelligence-card">
                  <span className="intelligence-card-icon">
                    TIME
                  </span>

                  <span className="intelligence-card-label">
                    Best Visit Time
                  </span>

                  <strong>{getBestVisitHour()}</strong>

                  <small>{getBestVisitMessage()}</small>
                </div>

                <div className="intelligence-card">
                  <span className="intelligence-card-icon">
                    WEATHER
                  </span>

                  <span className="intelligence-card-label">
                    Weather
                  </span>

                  <strong>
                    {weatherData ? "Ready" : "—"}
                  </strong>

                  <small>
                    {getSafeString(
                      currentWeatherStatus?.label,
                      "Weather analysis unavailable"
                    )}
                  </small>
                </div>
              </div>

              <div className="intelligence-recommendation">
                <strong>Crowd Recommendation</strong>
                <p>{getCrowdRecommendation()}</p>
              </div>

              <div
                className={
                  `intelligence-alert intelligence-alert-${intelligenceAlert.type}`
                }
              >
                <div className="intelligence-alert-icon">
                  {intelligenceAlert.type === "good"
                    ? "OK"
                    : "!"}
                </div>

                <div>
                  <strong>{intelligenceAlert.title}</strong>

                  <p>{intelligenceAlert.message}</p>
                </div>
              </div>

              {travelAlerts.length > 0 && (
                <div className="travel-alerts-panel">
                  <div className="travel-alerts-header">
                    <div>
                      <span className="travel-alerts-label">
                        WEATHER & CROWD ALERTS
                      </span>

                      <h3>
                        Live travel conditions for {destination}
                      </h3>
                    </div>

                    <span className="travel-alerts-count">
                      {travelAlerts.length}{" "}
                      {travelAlerts.length === 1
                        ? "Alert"
                        : "Alerts"}
                    </span>
                  </div>

                  <div className="travel-alerts-list">
                    {travelAlerts.map((alert, index) => (
                      <div
                        className={
                          `travel-alert-card travel-alert-${alert.type}`
                        }
                        key={`${alert.label}-${index}`}
                      >
                        <div className="travel-alert-icon">
                          {alert.type === "good"
                            ? "OK"
                            : alert.type === "danger"
                              ? "!"
                              : "•"}
                        </div>

                        <div className="travel-alert-content">
                          <span>{alert.label}</span>
                          <strong>{alert.title}</strong>
                          <p>{alert.message}</p>
                          <small>{alert.action}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="smart-replan-box">
                <div>
                  <span>PLAN ADJUSTMENT</span>

                  <strong>
                    The plan can be adjusted when conditions change.
                  </strong>

                  <p>
                    Review the recommended visit window before
                    finalizing your itinerary.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={analyzeIntelligence}
                  disabled={intelligenceLoading}
                >
                  Re-analyze
                </button>
              </div>
            </section>
          )}

          <label>How many days?</label>

          <input
            type="number"
            min="1"
            placeholder="Example: 5"
            value={days}
            onChange={(event) => setDays(event.target.value)}
          />

          <label>What is your budget?</label>

          <input
            type="number"
            min="1"
            placeholder="Example: 15000"
            value={budget}
            onChange={(event) =>
              setBudget(event.target.value)
            }
          />

          <label>Who are you travelling with?</label>

          <div className="interest-options">
            {["Solo", "Couple", "Family", "Friends"].map(
              (type) => (
                <button
                  type="button"
                  key={type}
                  className={
                    travelType === type
                      ? "interest-btn selected"
                      : "interest-btn"
                  }
                  onClick={() => setTravelType(type)}
                >
                  {type}
                </button>
              )
            )}
          </div>

          <label>What is your travel preference?</label>

          <div className="interest-options">
            {[
              "Relaxed",
              "Balanced",
              "Adventure",
              "Luxury"
            ].map((preference) => (
              <button
                type="button"
                key={preference}
                className={
                  travelPreference === preference
                    ? "interest-btn selected"
                    : "interest-btn"
                }
                onClick={() =>
                  setTravelPreference(preference)
                }
              >
                {preference}
              </button>
            ))}
          </div>

          <label>What are you interested in?</label>

          <div className="interest-options">
            {interestList.map((interest) => (
              <button
                type="button"
                key={interest}
                className={
                  interests.includes(interest)
                    ? "interest-btn selected"
                    : "interest-btn"
                }
                onClick={() =>
                  handleInterestChange(interest)
                }
              >
                {interest}
              </button>
            ))}
          </div>

          <button type="submit" className="plan-btn">
            Generate Trip Plan
          </button>
        </form>
      </div>
    </div>
  );
}

export default TripPlanner;
