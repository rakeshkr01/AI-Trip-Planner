import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TravelPreparation.css";

const activityOptions = [
  "Nature",
  "Adventure",
  "Sightseeing",
  "Beach",
  "Food",
  "Shopping",
  "Wildlife",
  "Historical Places"
];

const destinationSuggestions = [
  "Manali",
  "Shimla",
  "Leh",
  "Ladakh",
  "Srinagar",
  "Goa",
  "Kerala",
  "Mumbai",
  "Jaipur",
  "Delhi",
  "Puri",
  "Gangtok",
  "Darjeeling",
  "Nainital",
  "Mussoorie",
  "Auli",
  "Spiti",
  "Tawang",
  "Jaisalmer",
  "Jodhpur",
  "Udaipur",
  "Agra",
  "Varanasi",
  "Hyderabad",
  "Chennai"
];

const destinationProfiles = {
  manali: {
    climate: "cold",
    clothing: [
      "Warm jacket",
      "Full-sleeve T-shirts",
      "Thermal inner layer",
      "Warm trousers",
      "Warm socks",
      "Light gloves"
    ],
    shoes: [
      "Trekking shoes with good grip",
      "Comfortable walking shoes"
    ]
  },
  shimla: {
    climate: "cold",
    clothing: [
      "Warm jacket",
      "Full-sleeve T-shirts",
      "Thermal layer",
      "Comfortable trousers",
      "Warm socks",
      "Light sweater"
    ],
    shoes: [
      "Grip-based walking shoes",
      "Comfortable closed shoes",
      "Trekking shoes"
    ]
  },
  leh: {
    climate: "cold",
    clothing: [
      "Layered warm clothing",
      "Thermal inner wear",
      "Warm jacket",
      "Full-length trousers",
      "Warm socks",
      "Gloves and cap"
    ],
    shoes: [
      "Sturdy trekking shoes",
      "Comfortable walking shoes",
      "Closed outdoor shoes"
    ]
  },
  ladakh: {
    climate: "cold",
    clothing: [
      "Layered warm clothing",
      "Thermal inner wear",
      "Insulated jacket",
      "Full-length trousers",
      "Warm socks",
      "Gloves and cap"
    ],
    shoes: [
      "Sturdy trekking shoes",
      "High-grip outdoor shoes",
      "Comfortable walking shoes"
    ]
  },
  goa: {
    climate: "hot",
    clothing: [
      "Light cotton T-shirts",
      "Comfortable shorts or trousers",
      "Light casual shirts",
      "Extra change of clothes",
      "Comfortable sleepwear"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Sandals",
      "Water-friendly footwear"
    ]
  },
  kerala: {
    climate: "warm",
    clothing: [
      "Light cotton clothes",
      "Breathable T-shirts",
      "Comfortable trousers",
      "Extra change of clothes",
      "Light casual wear"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Sandals",
      "Water-resistant footwear"
    ]
  },
  mumbai: {
    climate: "warm",
    clothing: [
      "Light cotton T-shirts",
      "Breathable shirts",
      "Comfortable trousers",
      "Light casual clothes",
      "Extra change of clothes"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Light sneakers",
      "Water-resistant footwear"
    ]
  },
  jaipur: {
    climate: "hot",
    clothing: [
      "Light cotton clothes",
      "Breathable shirts",
      "Comfortable trousers",
      "Light casual wear",
      "Cap or hat"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Light sneakers",
      "Sandals"
    ]
  },
  delhi: {
    climate: "warm",
    clothing: [
      "Light breathable clothes",
      "Cotton T-shirts",
      "Comfortable trousers",
      "Light casual wear"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Light sneakers",
      "Casual sandals"
    ]
  }
};

const activityRules = {
  Adventure: {
    clothing: [
      "Quick-dry activewear",
      "Comfortable stretch trousers"
    ],
    shoes: [
      "Trekking shoes with strong grip"
    ],
    gear: [
      "Small backpack",
      "Water bottle",
      "Basic first-aid kit"
    ]
  },
  Nature: {
    clothing: [
      "Comfortable outdoor clothing"
    ],
    shoes: [
      "Comfortable walking shoes"
    ],
    gear: [
      "Small backpack",
      "Sunglasses",
      "Water bottle"
    ]
  },
  Beach: {
    clothing: [
      "Light beachwear",
      "Extra change of clothes"
    ],
    shoes: [
      "Sandals or water-friendly footwear"
    ],
    gear: [
      "Sunglasses",
      "Cap or hat",
      "Waterproof pouch"
    ]
  },
  Sightseeing: {
    clothing: [
      "Comfortable day-long sightseeing clothes"
    ],
    shoes: [
      "Cushioned walking shoes"
    ],
    gear: [
      "Small day backpack",
      "Water bottle",
      "Power bank"
    ]
  },
  Wildlife: {
    clothing: [
      "Full-length comfortable clothing",
      "Neutral-colored outdoor clothes"
    ],
    shoes: [
      "Closed-toe sturdy shoes"
    ],
    gear: [
      "Small backpack",
      "Sunglasses",
      "Water bottle"
    ]
  },
  Shopping: {
    clothing: [
      "Light comfortable casual clothes"
    ],
    shoes: [
      "Comfortable walking shoes"
    ],
    gear: [
      "Foldable shopping bag",
      "Small backpack"
    ]
  },
  Food: {
    clothing: [
      "Comfortable casual clothes"
    ],
    shoes: [
      "Comfortable everyday footwear"
    ],
    gear: [
      "Water bottle",
      "Hand sanitizer"
    ]
  },
  "Historical Places": {
    clothing: [
      "Comfortable modest sightseeing clothes"
    ],
    shoes: [
      "Comfortable walking shoes"
    ],
    gear: [
      "Small day backpack",
      "Water bottle",
      "Power bank"
    ]
  }
};

const getDestinationProfile = (destination) => {
  const key = destination.trim().toLowerCase();

  if (destinationProfiles[key]) {
    return destinationProfiles[key];
  }

  const coldPlaces = [
    "gangtok",
    "darjeeling",
    "nainital",
    "mussoorie",
    "auli",
    "spiti",
    "tawang"
  ];

  const hotPlaces = [
    "jaisalmer",
    "jodhpur",
    "udaipur",
    "agra",
    "varanasi",
    "hyderabad",
    "chennai"
  ];

  if (coldPlaces.includes(key)) {
    return {
      climate: "cool",
      clothing: [
        "Light warm jacket",
        "Full-sleeve T-shirts",
        "Comfortable trousers",
        "Light sweater",
        "Warm socks"
      ],
      shoes: [
        "Comfortable walking shoes",
        "Closed outdoor shoes"
      ]
    };
  }

  if (hotPlaces.includes(key)) {
    return {
      climate: "hot",
      clothing: [
        "Light cotton clothes",
        "Breathable T-shirts",
        "Comfortable trousers",
        "Cap or hat",
        "Extra change of clothes"
      ],
      shoes: [
        "Light walking shoes",
        "Comfortable sneakers",
        "Sandals"
      ]
    };
  }

  return {
    climate: "moderate",
    clothing: [
      "Comfortable T-shirts",
      "Light casual shirts",
      "Comfortable trousers",
      "One light jacket",
      "Extra change of clothes"
    ],
    shoes: [
      "Comfortable walking shoes",
      "Light sneakers"
    ]
  };
};

const buildRecommendations = (
  destination,
  activities,
  tripDays
) => {
  const profile = getDestinationProfile(destination);

  const clothing = [...profile.clothing];
  const shoes = [...profile.shoes];
  const gear = [];

  activities.forEach((activity) => {
    const rule = activityRules[activity];

    if (!rule) {
      return;
    }

    rule.clothing.forEach((item) => {
      if (!clothing.includes(item)) {
        clothing.push(item);
      }
    });

    rule.shoes.forEach((item) => {
      if (!shoes.includes(item)) {
        shoes.push(item);
      }
    });

    rule.gear?.forEach((item) => {
      if (!gear.includes(item)) {
        gear.push(item);
      }
    });
  });

  if (Number(tripDays) >= 4) {
    clothing.push("Extra outfit for the trip duration");
  }

  if (Number(tripDays) >= 7) {
    clothing.push("Laundry-friendly clothing rotation");
  }

  return {
    climate: profile.climate,
    clothing: clothing.slice(0, 10),
    shoes: shoes.slice(0, 7),
    gear: gear.slice(0, 8)
  };
};

const getPreparationScore = (
  destination,
  travelDate,
  tripDays,
  activities
) => {
  let score = 0;

  if (destination) {
    score += 25;
  }

  if (travelDate) {
    score += 20;
  }

  if (tripDays) {
    score += 20;
  }

  if (activities.length > 0) {
    score += 20;
  }

  if (activities.length >= 3) {
    score += 15;
  }

  return Math.min(score, 100);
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

const getDailyWeather = (weatherData) => {
  const hourly = weatherData?.hourly;

  if (!hourly?.time || !Array.isArray(hourly.time)) {
    return [];
  }

  const result = [];
  const seenDates = new Set();

  hourly.time.forEach((time, index) => {
    const date = time.split("T")[0];

    if (
      time.endsWith("12:00") &&
      !seenDates.has(date)
    ) {
      seenDates.add(date);

      result.push({
        date,
        temperature: Number(
          hourly.temperature_2m?.[index] ?? 0
        ),
        precipitationProbability: Number(
          hourly.precipitation_probability?.[index] ?? 0
        ),
        humidity: Number(
          hourly.relative_humidity_2m?.[index] ?? 0
        ),
        weatherCode: Number(
          hourly.weather_code?.[index] ?? 0
        )
      });
    }
  });

   return result.slice(0, 7);
 
};

function TravelPreparation() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [tripDays, setTripDays] = useState("");
  const [activities, setActivities] = useState([]);

  const [showAnalysis, setShowAnalysis] = useState(false);

  const [recommendations, setRecommendations] =
    useState(null);

  const [weatherData, setWeatherData] = useState(null);

  const [weatherLoading, setWeatherLoading] =
    useState(false);

  const [weatherError, setWeatherError] = useState("");

  const [activeFeature, setActiveFeature] =
    useState(null);

  useEffect(() => {
    if (!activeFeature) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveFeature(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [activeFeature]);

  const handleActivityChange = (activity) => {
    setActivities((current) => {
      if (current.includes(activity)) {
        return current.filter(
          (item) => item !== activity
        );
      }

      return [...current, activity];
    });

    setShowAnalysis(false);
    setActiveFeature(null);
  };

  const analyzeWeather = async () => {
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
          data?.message ||
            "Unable to load weather prediction."
        );
      }

      setWeatherData(data);
    } catch (error) {
      console.error(
        "Weather prediction error:",
        error
      );

      setWeatherData(null);

      setWeatherError(
        error.message ||
          "Unable to load weather prediction."
      );
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleAnalyzeTrip = async () => {
    if (!destination.trim()) {
      alert("Please enter your destination.");
      return;
    }

    if (!travelDate) {
      alert("Please select your travel date.");
      return;
    }

    if (!tripDays) {
      alert("Please select trip duration.");
      return;
    }

    if (activities.length === 0) {
      alert("Please select at least one activity.");
      return;
    }

    const result = buildRecommendations(
      destination,
      activities,
      tripDays
    );

    setRecommendations(result);
    setActiveFeature(null);
    setShowAnalysis(true);

    await analyzeWeather();
  };

  const preparationScore = getPreparationScore(
    destination,
    travelDate,
    tripDays,
    activities
  );

  const dailyWeather = getDailyWeather(weatherData);

  const selectedWeather =
    dailyWeather.find(
      (item) => item.date === travelDate
    ) || dailyWeather[0];

  const getClothingQuantity = () => {
    const days = Number(tripDays);

    return {
      tshirts:
        days <= 2
          ? "2-3"
          : days <= 5
            ? "4-5"
            : "6-7",

      trousers:
        days <= 3
          ? "2"
          : days <= 6
            ? "3"
            : "4",

      socks:
        days <= 3
          ? "3-4 pairs"
          : days <= 6
            ? "5-7 pairs"
            : "7-10 pairs"
    };
  };

  const clothingQuantity = getClothingQuantity();

  const featureCards = [
    {
      id: "weather",
      label: "LIVE FORECAST",
      title: "Weather Preparation",
      text:
        "Check temperature, rain probability, humidity and weather conditions for your trip.",
      value: weatherLoading
        ? "Loading..."
        : weatherData
          ? "Available"
          : "Check Forecast"
    },
    {
      id: "clothing",
      label: "PERSONALIZED",
      title: "Clothing",
      text:
        "Get clothing recommendations according to destination, duration and activities.",
      value: `${recommendations?.clothing?.length || 0} Suggestions`
    },
    {
      id: "footwear",
      label: "ACTIVITY MATCH",
      title: "Footwear",
      text:
        "Choose footwear according to walking, adventure, beach and outdoor activities.",
      value: `${recommendations?.shoes?.length || 0} Suggestions`
    },
    {
      id: "food",
      label: "TRIP READY",
      title: "Food & Drinks",
      text:
        "Prepare water, snacks and convenient food according to your journey.",
      value:
        Number(tripDays) >= 5
          ? "Long Trip"
          : "Standard Trip"
    },
    {
      id: "essentials",
      label: "CHECKLIST",
      title: "Travel Essentials",
      text:
        "Keep your important everyday travel items ready before departure.",
      value: "Checklist"
    },
    {
      id: "gear",
      label: "ACTIVITY BASED",
      title: "Activity Gear",
      text:
        "Get gear suggestions based on the activities selected for your trip.",
      value: `${recommendations?.gear?.length || 0} Items`
    },
    {
      id: "safety",
      label: "IMPORTANT",
      title: "Documents & Safety",
      text:
        "Review documents, emergency items and personal safety essentials.",
      value: "Safety Check"
    },
    {
      id: "score",
      label: "TRIP STATUS",
      title: "Trip Readiness",
      text:
        "See your preparation score and understand what is ready before departure.",
      value: `${preparationScore}% Ready`
    }
  ];

  const renderFeatureDetailContent = () => {
    if (!activeFeature) {
      return null;
    }

    if (activeFeature === "weather") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>LIVE WEATHER FORECAST</span>
              <h3>
                Weather for {destination}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setActiveFeature(null)}
            >
              Close
            </button>
          </div>

          {weatherLoading && (
            <div className="detail-loading">
              Loading weather forecast...
            </div>
          )}

          {weatherError && (
            <div className="detail-error">
              {weatherError}
            </div>
          )}

          {weatherData && !weatherLoading && (
            <>
              <div className="weather-summary-grid">
                <div>
                  <span>SELECTED DATE</span>
                  <strong>
                    {selectedWeather?.date ||
                      travelDate}
                  </strong>
                </div>

                <div>
                  <span>TEMPERATURE</span>
                  <strong>
                    {selectedWeather
                      ? `${Math.round(
                          selectedWeather.temperature
                        )}°C`
                      : "Unavailable"}
                  </strong>
                </div>

                <div>
                  <span>RAIN PROBABILITY</span>
                  <strong>
                    {selectedWeather
                      ? `${Math.round(
                          selectedWeather.precipitationProbability
                        )}%`
                      : "Unavailable"}
                  </strong>
                </div>

                <div>
                  <span>HUMIDITY</span>
                  <strong>
                    {selectedWeather
                      ? `${Math.round(
                          selectedWeather.humidity
                        )}%`
                      : "Unavailable"}
                  </strong>
                </div>
              </div>

              <div className="weather-forecast-list">
                {dailyWeather.map((day) => (
                  <div
                    className={
                      day.date ===
                      selectedWeather?.date
                        ? "weather-detail-day active"
                        : "weather-detail-day"
                    }
                    key={day.date}
                  >
                    <div>
                      <strong>
                        {new Date(
                          day.date + "T12:00:00"
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            weekday: "short"
                          }
                        )}
                      </strong>

                      <small>
                        {day.date}
                      </small>
                    </div>

                    <strong>
                      {Math.round(
                        day.temperature
                      )}
                      °C
                    </strong>

                    <span>
                      {getWeatherDescription(
                        day.weatherCode
                      )}
                    </span>

                    <span>
                      {Math.round(
                        day.precipitationProbability
                      )}
                      % rain
                    </span>
                  </div>
                ))}
              </div>

              <div className="weather-preparation-note">
                <strong>
                  Preparation suggestion
                </strong>

                <p>
                  {selectedWeather &&
                  selectedWeather.precipitationProbability >=
                    50
                    ? "Rain protection should be kept ready. Carry a compact umbrella or rain protection and keep outdoor activities flexible."
                    : selectedWeather &&
                        selectedWeather.temperature >=
                          30
                      ? "The temperature may feel warm. Prefer breathable clothing, water and sun protection."
                      : selectedWeather &&
                          selectedWeather.temperature <=
                            15
                        ? "Cool conditions are expected. Carry warm layers and suitable closed footwear."
                        : "Weather conditions look suitable for normal sightseeing. Keep one weather-protection layer ready."}
                </p>
              </div>
            </>
          )}
        </div>
      );
    }

    if (activeFeature === "clothing") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>
                PERSONALIZED CLOTHING PLAN
              </span>

              <h3>
                What to Pack for {destination}
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="quantity-grid">
            <div>
              <span>T-SHIRTS / TOPS</span>
              <strong>
                {clothingQuantity.tshirts}
              </strong>
            </div>

            <div>
              <span>TROUSERS</span>
              <strong>
                {clothingQuantity.trousers}
              </strong>
            </div>

            <div>
              <span>SOCKS</span>
              <strong>
                {clothingQuantity.socks}
              </strong>
            </div>
          </div>

          <div className="detail-list">
            {recommendations?.clothing.map(
              (item) => (
                <div key={item}>
                  <span>✓</span>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      );
    }

    if (activeFeature === "footwear") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>FOOTWEAR PLAN</span>
              <h3>
                Footwear for Your Activities
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="detail-list">
            {recommendations?.shoes.map(
              (item) => (
                <div key={item}>
                  <span>✓</span>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>

          <div className="detail-tip">
            <strong>Footwear tip</strong>

            <p>
              Wear your most comfortable pair
              while travelling and keep
              activity-specific footwear packed
              separately.
            </p>
          </div>
        </div>
      );
    }

    if (activeFeature === "food") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>FOOD & HYDRATION</span>

              <h3>
                Food Preparation Plan
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="detail-list">
            <div>
              <span>✓</span>
              <p>Reusable water bottle</p>
            </div>

            <div>
              <span>✓</span>
              <p>Light travel snacks</p>
            </div>

            <div>
              <span>✓</span>
              <p>Energy food for long journeys</p>
            </div>

            <div>
              <span>✓</span>
              <p>Electrolyte or hydration option</p>
            </div>

            <div>
              <span>✓</span>
              <p>Basic personal food requirements</p>
            </div>
          </div>

          <div className="detail-tip">
            <strong>Trip duration</strong>

            <p>
              For a {tripDays}-day trip, keep
              convenient snacks and water available
              during travel days and outdoor
              activities.
            </p>
          </div>
        </div>
      );
    }

    if (activeFeature === "essentials") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>TRAVEL CHECKLIST</span>

              <h3>
                Essential Items
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="detail-check-grid">
            <div>Phone charger</div>
            <div>Power bank</div>
            <div>Personal care items</div>
            <div>Small backpack</div>
            <div>Water bottle</div>
            <div>Hand sanitizer</div>
            <div>Sunglasses</div>
            <div>Extra storage pouch</div>
          </div>
        </div>
      );
    }

    if (activeFeature === "gear") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>ACTIVITY GEAR</span>

              <h3>
                Gear for Your Trip
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="selected-gear-activities">
            {activities.map((activity) => (
              <span key={activity}>
                {activity}
              </span>
            ))}
          </div>

          <div className="detail-list">
            {recommendations?.gear.map(
              (item) => (
                <div key={item}>
                  <span>✓</span>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      );
    }

    if (activeFeature === "safety") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>DOCUMENTS & SAFETY</span>

              <h3>
                Before You Leave
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="detail-check-grid">
            <div>Government ID</div>
            <div>Travel tickets</div>
            <div>Hotel booking details</div>
            <div>Emergency contact</div>
            <div>Required medicines</div>
            <div>Basic first-aid items</div>
            <div>Important phone numbers</div>
            <div>Digital document backup</div>
          </div>

          <div className="detail-tip">
            <strong>Safety reminder</strong>

            <p>
              Keep important documents available
              digitally and carry the required
              original documents when travelling.
            </p>
          </div>
        </div>
      );
    }

    if (activeFeature === "score") {
      return (
        <div className="feature-detail-panel">
          <div className="feature-detail-header">
            <div>
              <span>TRIP READINESS</span>

              <h3>
                Your Preparation Score
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveFeature(null)
              }
            >
              Close
            </button>
          </div>

          <div className="readiness-detail">
            <strong>
              {preparationScore}%
            </strong>

            <div className="readiness-bar">
              <span
                style={{
                  width: `${preparationScore}%`
                }}
              />
            </div>

            <p>
              Your plan includes destination,
              travel date, trip duration and
              selected activities.
            </p>
          </div>

          <div className="readiness-items">
            <div>
              <span>✓</span>
              Destination selected
            </div>

            <div>
              <span>✓</span>
              Travel date selected
            </div>

            <div>
              <span>✓</span>
              Trip duration selected
            </div>

            <div>
              <span>✓</span>
              Activities selected
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const renderFeatureDetails = () => {
    if (!activeFeature) {
      return null;
    }

    return (
      <div
        className="feature-detail-modal-backdrop"
        role="presentation"
        onClick={() => setActiveFeature(null)}
      >
        <div
          className="feature-detail-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Trip preparation details"
          onClick={(event) => event.stopPropagation()}
        >
          {renderFeatureDetailContent()}
        </div>
      </div>
    );
  };

  return (
    <div className="travel-preparation-page">
      <div className="travel-preparation-container">
        <button
          type="button"
          className="travel-back-button"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

        <div className="travel-preparation-header">
          <span className="travel-preparation-label">
            AI TRAVEL ASSISTANT
          </span>

          <h1>
            AI Travel <span>Preparation</span>
          </h1>

          <p>
            Prepare smarter for your journey with
            personalized suggestions for weather,
            clothing, food and travel essentials.
          </p>
        </div>

        <section className="travel-preparation-form-card">
          <div className="travel-form-header">
            <span className="form-section-label">
              TRIP DETAILS
            </span>

            <h2>
              Tell Us About Your Trip
            </h2>

            <p>
              Enter your trip details to get
              personalized preparation suggestions.
            </p>
          </div>

          <div className="travel-form-grid">
            <div className="travel-form-field">
              <label>
                Destination
              </label>

              <input
                type="text"
                list="destination-suggestions"
                value={destination}
                onChange={(event) => {
                  setDestination(
                    event.target.value
                  );
                  setShowAnalysis(false);
                  setWeatherError("");
                }}
                placeholder="Search destination"
                autoComplete="off"
              />

              <datalist id="destination-suggestions">
                {destinationSuggestions.map(
                  (place) => (
                    <option
                      key={place}
                      value={place}
                    />
                  )
                )}
              </datalist>
            </div>

            <div className="travel-form-field">
              <label>
                Travel Date
              </label>

              <input
                type="date"
                value={travelDate}
                onChange={(event) => {
                  setTravelDate(
                    event.target.value
                  );
                  setShowAnalysis(false);
                }}
              />
            </div>

            <div className="travel-form-field">
              <label>
                Trip Duration
              </label>

              <select
                value={tripDays}
                onChange={(event) => {
                  setTripDays(
                    event.target.value
                  );
                  setShowAnalysis(false);
                }}
              >
                <option value="">
                  Select duration
                </option>

                <option value="1">
                  1 Day
                </option>

                <option value="2">
                  2 Days
                </option>

                <option value="3">
                  3 Days
                </option>

                <option value="4">
                  4 Days
                </option>

                <option value="5">
                  5 Days
                </option>

                <option value="6">
                  6 Days
                </option>

                <option value="7">
                  7 Days
                </option>

                <option value="10">
                  10 Days
                </option>

                <option value="14">
                  14 Days
                </option>
              </select>
            </div>
          </div>

          <div className="activity-selection-section">
            <div className="activity-selection-header">
              <div>
                <span className="form-section-label">
                  ACTIVITIES & INTERESTS
                </span>

                <p>
                  Select activities so the
                  preparation plan can be
                  personalized.
                </p>
              </div>

              <span className="activity-count">
                {activities.length} Selected
              </span>
            </div>

            <div className="activity-options">
              {activityOptions.map(
                (activity) => (
                  <button
                    type="button"
                    key={activity}
                    className={
                      activities.includes(
                        activity
                      )
                        ? "activity-option active"
                        : "activity-option"
                    }
                    onClick={() =>
                      handleActivityChange(
                        activity
                      )
                    }
                  >
                    {activity}

                    {activities.includes(
                      activity
                    ) && (
                      <strong>
                        Selected
                      </strong>
                    )}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="button"
            className="analyze-trip-button"
            onClick={handleAnalyzeTrip}
            disabled={weatherLoading}
          >
            {weatherLoading
              ? "Analyzing Your Trip..."
              : "Analyze My Trip"}
          </button>
        </section>

        {showAnalysis && recommendations && (
          <section className="trip-analysis-section">
            <div className="trip-analysis-header">
              <div>
                <span className="trip-analysis-label">
                  PERSONALIZED TRIP REPORT
                </span>

                <h2>
                  Your Trip Preparation Plan
                </h2>

                <p>
                  Your preparation plan is
                  customized according to
                  destination, duration, travel
                  date and activities.
                </p>
              </div>

              <div className="analysis-score-box">
                <span>
                  Preparation Score
                </span>

                <strong>
                  {preparationScore}%
                </strong>
              </div>
            </div>

            <div className="trip-overview">
              <div>
                <span>DESTINATION</span>

                <strong>
                  {destination}
                </strong>
              </div>

              <div>
                <span>TRAVEL DATE</span>

                <strong>
                  {travelDate}
                </strong>
              </div>

              <div>
                <span>DURATION</span>

                <strong>
                  {tripDays} Days
                </strong>
              </div>

              <div>
                <span>ACTIVITIES</span>

                <strong>
                  {activities.length} Selected
                </strong>
              </div>
            </div>

            <div className="feature-card-grid">
              {featureCards.map((feature) => (
                <button
                  type="button"
                  key={feature.id}
                  className={
                    activeFeature === feature.id
                      ? "preparation-feature-card active"
                      : "preparation-feature-card"
                  }
                  onClick={() =>
                    setActiveFeature(
                      feature.id
                    )
                  }
                >
                  <div className="feature-card-icon">
                    {feature.title.charAt(0)}
                  </div>

                  <div className="feature-card-content">
                    <span>
                      {feature.label}
                    </span>

                    <h3>
                      {feature.title}
                    </h3>

                    <p>
                      {feature.text}
                    </p>

                    <strong>
                      {feature.value}
                    </strong>
                  </div>

                  <span className="feature-card-arrow">
                    →
                  </span>
                </button>
              ))}
            </div>

            {renderFeatureDetails()}
          </section>
        )}
      </div>
    </div>
  );
}

export default TravelPreparation;
