
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavigationBar from "../components/Navbar";
import "./MyTrips.css";

const API_URL = "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/trips";
const BOOKINGS_API_URL = "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings";

const destinationImages = {
  "andhra pradesh": "/images/trips/andhra-pradesh.jpg",
  andhra: "/images/trips/andhra-pradesh.jpg",
  "arunachal pradesh": "/images/trips/arunachal-pradesh.jpg",
  arunachal: "/images/trips/arunachal-pradesh.jpg",
  assam: "/images/trips/assam.jpg",
  bihar: "/images/trips/bihar.jpg",
  chhattisgarh: "/images/trips/chhattisgarh.jpg",
  chattisgarh: "/images/trips/chhattisgarh.jpg",
  goa: "/images/trips/goa.jpg",
  gujarat: "/images/trips/gujarat.jpg",
  haryana: "/images/trips/haryana.jpg",
  "himachal pradesh": "/images/trips/himachal-pradesh.jpg",
  himachal: "/images/trips/himachal-pradesh.jpg",
  manali: "/images/trips/himachal-pradesh.jpg",
  jharkhand: "/images/trips/jharkhand.jpg",
  ranchi: "/images/trips/jharkhand.jpg",
  karnataka: "/images/trips/karnataka.jpg",
  hampi: "/images/trips/karnataka.jpg",
  kerala: "/images/trips/kerala.jpg",
  alleppey: "/images/trips/kerala.jpg",
  kochi: "/images/trips/kerala.jpg",
  "madhya pradesh": "/images/trips/madhya-pradesh.jpg",
  maharashtra: "/images/trips/maharashtra.jpg",
  mumbai: "/images/trips/maharashtra.jpg",
  manipur: "/images/trips/manipur.jpg",
  meghalaya: "/images/trips/meghalaya.jpg",
  shillong: "/images/trips/meghalaya.jpg",
  mizoram: "/images/trips/mizoram.jpg",
  aizawl: "/images/trips/mizoram.jpg",
  nagaland: "/images/trips/nagaland.jpg",
  kohima: "/images/trips/nagaland.jpg",
  odisha: "/images/trips/odisha.jpg",
  orissa: "/images/trips/odisha.jpg",
  puri: "/images/trips/odisha.jpg",
  punjab: "/images/trips/punjab.jpg",
  amritsar: "/images/trips/punjab.jpg",
  rajasthan: "/images/trips/rajasthan.jpg",
  jaipur: "/images/trips/rajasthan.jpg",
  udaipur: "/images/trips/rajasthan.jpg",
  jodhpur: "/images/trips/rajasthan.jpg",
  sikkim: "/images/trips/sikkim.jpg",
  gangtok: "/images/trips/sikkim.jpg",
  "tamil nadu": "/images/trips/tamil-nadu.jpg",
  tamilnadu: "/images/trips/tamil-nadu.jpg",
  chennai: "/images/trips/tamil-nadu.jpg",
  telangana: "/images/trips/telangana.jpg",
  hyderabad: "/images/trips/telangana.jpg",
  tripura: "/images/trips/tripura.jpg",
  agartala: "/images/trips/tripura.jpg",
  "uttar pradesh": "/images/trips/uttar-pradesh.jpg",
  agra: "/images/trips/uttar-pradesh.jpg",
  varanasi: "/images/trips/uttar-pradesh.jpg",
  uttarakhand: "/images/trips/uuttar-pradesh.jpg",
  rishikesh: "/images/trips/uttarakhand.jpg",
  dehradun: "/images/trips/uttarakhand.jpg",
  "west bengal": "/images/trips/west-bengal.jpg",
  westbengal: "/images/trips/west-bengal.jpg",
  kolkata: "/images/trips/west-bengal.jpg",
  darjeeling: "/images/trips/west-bengal.jpg",
  "andaman and nicobar islands":
    "/images/trips/andaman-nicobar.jpg",
  andaman: "/images/trips/andaman-nicobar.jpg",
  "andaman nicobar": "/images/trips/andaman-nicobar.jpg",
  chandigarh: "/images/trips/chandigarh.jpg",
  "dadra and nagar haveli and daman and diu":
    "/images/trips/dadra-nagar-haveli-daman-diu.jpg",
  daman: "/images/trips/dadra-nagar-haveli-daman-diu.jpg",
  diu: "/images/trips/dadra-nagar-haveli-daman-diu.jpg",
  silvassa: "/images/trips/dadra-nagar-haveli-daman-diu.jpg",
  delhi: "/images/trips/delhi.jpg",
  "new delhi": "/images/trips/delhi.jpg",
  "jammu and kashmir": "/images/trips/jammu-kashmir.jpg",
  "jammu kashmir": "/images/trips/jammu-kashmir.jpg",
  kashmir: "/images/trips/jammu-kashmir.jpg",
  srinagar: "/images/trips/jammu-kashmir.jpg",
  ladakh: "/images/trips/ladakh.jpg",
  leh: "/images/trips/ladakh.jpg",
  lakshadweep: "/images/trips/lakshadweep.jpg",
  puducherry: "/images/trips/puducherry.jpg",
  pondicherry: "/images/trips/puducherry.jpg",
  default: "/images/trips/default.jpg"
};

const getDestinationImage = (destination, state) => {
  const text = `${destination || ""} ${state || ""}`.toLowerCase();

  const key = Object.keys(destinationImages).find(
    (item) =>
      item !== "default" &&
      text.includes(item)
  );

  return destinationImages[key || "default"];
};

const formatDate = (date) => {
  if (!date) return "Date not set";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return String(date);
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const formatBookingDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return String(date);
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const getTripStatus = (trip) => {
  if (trip.status) {
    return String(trip.status).toLowerCase();
  }

  if (trip.completed === true) {
    return "completed";
  }

  if (trip.ongoing === true) {
    return "ongoing";
  }

  return "upcoming";
};

const getTripHealth = (trip) => {
  let score = 55;

  if (trip.destination) score += 10;
  if (trip.state) score += 5;
  if (trip.days) score += 10;
  if (trip.budget) score += 5;

  if (
    Array.isArray(trip.interests) &&
    trip.interests.length > 0
  ) {
    score += 5;
  }

  if (trip.itinerary) score += 10;

  return Math.min(score, 100);
};

const getHealthLabel = (score) => {
  if (score >= 80) return "Good";
  if (score >= 65) return "Needs Review";
  return "Incomplete";
};

const normalizeTrip = (trip) => {
  const destination =
    trip.destination ||
    trip.location ||
    "Unknown Trip";

  return {
    ...trip,
    id: trip._id || trip.id,
    destination,
    state: trip.state || "",
    days: Number(trip.days || 0),
    budget: Number(trip.budget || 0),
    interests: Array.isArray(trip.interests)
      ? trip.interests
      : [],
    status: getTripStatus(trip),
    health: getTripHealth(trip),
    image: getDestinationImage(
      destination,
      trip.state
    ),
    createdAt:
      trip.createdAt ||
      trip.created_at
  };
};

const normalizeBooking = (booking) => {
  const hotelName =
    booking.hotelName ||
    "Hotel Reservation";

  const destination =
    booking.hotelCity ||
    booking.hotelState ||
    booking.destination ||
    "Hotel";

  const rawStatus =
    String(
      booking.status || "Confirmed"
    ).toLowerCase();

  let status = "upcoming";

  if (rawStatus === "cancelled") {
    status = "cancelled";
  } else if (
    rawStatus === "completed"
  ) {
    status = "completed";
  } else if (
    booking.checkIn &&
    booking.checkOut
  ) {
    const today = new Date();
    const checkIn = new Date(
      booking.checkIn
    );
    const checkOut = new Date(
      booking.checkOut
    );

    today.setHours(0, 0, 0, 0);
    checkIn.setHours(0, 0, 0, 0);
    checkOut.setHours(0, 0, 0, 0);

    if (
      today >= checkIn &&
      today < checkOut
    ) {
      status = "ongoing";
    } else if (
      today >= checkOut
    ) {
      status = "completed";
    }
  }

  return {
    ...booking,
    id: booking._id || booking.id,
    hotelName,
    destination,
    state: booking.hotelState || "",
    status,
    image: getDestinationImage(
      destination,
      booking.hotelState
    ),
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    guests: Number(
      booking.guests || 1
    ),
    rooms: Number(
      booking.rooms || 1
    ),
    bookingReference:
      booking.bookingReference ||
      "Not available"
  };
};

const getFirstArrayValue = (value) => {
  if (!Array.isArray(value)) {
    return value;
  }

  const validValue = value.find(
    (item) =>
      item !== null &&
      item !== undefined &&
      item !== ""
  );

  return validValue ?? null;
};

const findWeatherValue = (
  object,
  keys
) => {
  if (
    !object ||
    typeof object !== "object"
  ) {
    return null;
  }

  for (const key of keys) {
    if (
      object[key] !== undefined &&
      object[key] !== null &&
      object[key] !== ""
    ) {
      return getFirstArrayValue(
        object[key]
      );
    }
  }

  for (const value of Object.values(
    object
  )) {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      const result =
        findWeatherValue(
          value,
          keys
        );

      if (
        result !== null &&
        result !== undefined
      ) {
        return result;
      }
    }
  }

  return null;
};

const getWeatherSource = (
  result
) => {
  if (!result) {
    return null;
  }

  if (result.weather) {
    return result.weather;
  }

  if (result.data?.weather) {
    return result.data.weather;
  }

  if (result.currentWeather) {
    return result.currentWeather;
  }

  if (
    result.data?.currentWeather
  ) {
    return result.data.currentWeather;
  }

  if (result.current) {
    return result;
  }

  if (result.data?.current) {
    return result.data;
  }

  return result.data || result;
};

const getCrowdSource = (
  result
) => {
  if (!result) {
    return null;
  }

  if (result.prediction) {
    return result.prediction;
  }

  if (result.data?.prediction) {
    return result.data.prediction;
  }

  if (result.data) {
    return result.data;
  }

  return result;
};

const getWeatherTemperature = (
  weather
) => {
  const value =
    findWeatherValue(
      weather,
      [
        "temperature_2m",
        "temperature",
        "temp",
        "currentTemperature",
        "current_temperature"
      ]
    );

  if (
    value === null ||
    value === undefined
  ) {
    return "Unavailable";
  }

  const numericValue =
    Number(value);

  if (
    Number.isNaN(
      numericValue
    )
  ) {
    return String(value);
  }

  return `${Math.round(
    numericValue * 10
  ) / 10}°C`;
};

const getWeatherHumidity = (
  weather
) => {
  const value =
    findWeatherValue(
      weather,
      [
        "relative_humidity_2m",
        "humidity",
        "relativeHumidity",
        "humidity_2m"
      ]
    );

  if (
    value === null ||
    value === undefined
  ) {
    return "Unavailable";
  }

  const numericValue =
    Number(value);

  if (
    Number.isNaN(
      numericValue
    )
  ) {
    return String(value);
  }

  return `${Math.round(
    numericValue * 10
  ) / 10}%`;
};

const getWeatherWind = (
  weather
) => {
  const value =
    findWeatherValue(
      weather,
      [
        "wind_speed_10m",
        "wind_speed",
        "windSpeed",
        "windspeed",
        "wind"
      ]
    );

  if (
    value === null ||
    value === undefined
  ) {
    return "Unavailable";
  }

  const numericValue =
    Number(value);

  if (
    Number.isNaN(
      numericValue
    )
  ) {
    return String(value);
  }

  return `${Math.round(
    numericValue * 10
  ) / 10} km/h`;
};

const getWeatherCondition = (
  weather
) => {
  const directValue =
    findWeatherValue(
      weather,
      [
        "condition",
        "description",
        "weatherCondition",
        "weather_description",
        "summary"
      ]
    );

  if (directValue) {
    return String(
      directValue
    );
  }

  const weatherArray =
    weather?.weather ||
    weather?.current?.weather ||
    weather?.data?.weather;

  if (
    Array.isArray(
      weatherArray
    ) &&
    weatherArray.length > 0
  ) {
    return (
      weatherArray[0]?.description ||
      weatherArray[0]?.main ||
      "Current weather"
    );
  }

  const code =
    findWeatherValue(
      weather,
      [
        "weather_code",
        "weatherCode"
      ]
    );

  if (
    code !== null &&
    code !== undefined
  ) {
    const weatherCode =
      Number(code);

    if (weatherCode === 0) {
      return "Clear sky";
    }

    if (
      [1, 2, 3].includes(
        weatherCode
      )
    ) {
      return "Partly cloudy";
    }

    if (
      [45, 48].includes(
        weatherCode
      )
    ) {
      return "Foggy";
    }

    if (
      [51, 53, 55].includes(
        weatherCode
      )
    ) {
      return "Drizzle";
    }

    if (
      [61, 63, 65].includes(
        weatherCode
      )
    ) {
      return "Rain";
    }

    if (
      [71, 73, 75, 77].includes(
        weatherCode
      )
    ) {
      return "Snow";
    }

    if (
      [80, 81, 82].includes(
        weatherCode
      )
    ) {
      return "Rain showers";
    }

    if (
      [95, 96, 99].includes(
        weatherCode
      )
    ) {
      return "Thunderstorm";
    }
  }

  return "Current weather";
};

const cleanDestinationName = (
  destination
) => {
  if (!destination) {
    return "";
  }

  return String(destination)
    .replace(
      /\s+copy(?:\s+copy)*$/i,
      ""
    )
    .trim();
};

function MyTrips() {
  const navigate = useNavigate();

  const [trips, setTrips] =
    useState([]);

  const [hotelBookings, setHotelBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [bookingLoading, setBookingLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [bookingError, setBookingError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [activeFilter, setActiveFilter] =
    useState("all");

  const [favorites, setFavorites] =
    useState(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "aiTripPlannerFavorites"
          ) || "[]"
        );
      } catch {
        return [];
      }
    });

  const [toast, setToast] =
    useState("");

  const [showPreferences, setShowPreferences] =
    useState(false);

  const [showLiveUpdates, setShowLiveUpdates] =
    useState(false);

  const [liveUpdateTrip, setLiveUpdateTrip] =
    useState(null);

  const [liveWeather, setLiveWeather] =
    useState(null);

  const [liveCrowd, setLiveCrowd] =
    useState(null);

  const [liveLoading, setLiveLoading] =
    useState(false);

  const [liveError, setLiveError] =
    useState("");

  const [weatherError, setWeatherError] =
    useState("");

  const [crowdError, setCrowdError] =
    useState("");

  const [preferences, setPreferences] =
    useState(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "aiTripPlannerPreferences"
          ) ||
            JSON.stringify({
              notifications: true,
              weatherAlerts: true,
              crowdAlerts: true,
              tripReminders: true
            })
        );
      } catch {
        return {
          notifications: true,
          weatherAlerts: true,
          crowdAlerts: true,
          tripReminders: true
        };
      }
    });

  const loadTrips = async () => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response =
        await fetch(
          API_URL,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            `Unable to load your trips. Status: ${response.status}`
        );
      }

      const receivedTrips =
        Array.isArray(
          data?.trips
        )
          ? data.trips
          : Array.isArray(data)
          ? data
          : [];

      setTrips(
        receivedTrips.map(
          normalizeTrip
        )
      );
    } catch (err) {
      console.error(
        "My Trips error:",
        err
      );

      setError(
        err.message ||
          "Unable to load trips."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadHotelBookings =
    async () => {
      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        navigate("/login");
        return;
      }

      setBookingLoading(true);
      setBookingError("");

      try {
        const response =
          await fetch(
            BOOKINGS_API_URL,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              `Unable to load hotel bookings. Status: ${response.status}`
          );
        }

        const receivedBookings =
          Array.isArray(
            data?.bookings
          )
            ? data.bookings
            : Array.isArray(data)
            ? data
            : [];

        const storedUser =
          localStorage.getItem(
            "user"
          );

        let currentUserId = "";

        if (storedUser) {
          try {
            const user =
              JSON.parse(
                storedUser
              );

            currentUserId =
              String(
                user?._id ||
                  user?.id ||
                  ""
              );
          } catch {
            currentUserId = "";
          }
        }

        const userBookings =
          currentUserId
            ? receivedBookings.filter(
                (booking) => {
                  const bookingUser =
                    booking?.userId;

                  const bookingUserId =
                    typeof bookingUser ===
                    "object"
                      ? bookingUser?._id ||
                        bookingUser?.id
                      : bookingUser;

                  return (
                    String(
                      bookingUserId ||
                        ""
                    ) ===
                    currentUserId
                  );
                }
              )
            : receivedBookings;

        const normalizedBookings =
          userBookings
            .filter(
              (booking) =>
                booking?.category ===
                  "Hotel" ||
                booking?.hotelName
            )
            .map(
              normalizeBooking
            );

        setHotelBookings(
          normalizedBookings
        );
      } catch (err) {
        console.error(
          "Hotel bookings error:",
          err
        );

        setBookingError(
          err.message ||
            "Unable to load hotel bookings."
        );
      } finally {
        setBookingLoading(
          false
        );
      }
    };

  const loadAllData = async () => {
    await Promise.all([
      loadTrips(),
      loadHotelBookings()
    ]);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "aiTripPlannerFavorites",
      JSON.stringify(
        favorites
      )
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(
      "aiTripPlannerPreferences",
      JSON.stringify(
        preferences
      )
    );
  }, [preferences]);

  const showToast = (
    message
  ) => {
    setToast(message);

    window.clearTimeout(
      window.__tripToastTimer
    );

    window.__tripToastTimer =
      window.setTimeout(() => {
        setToast("");
      }, 2500);
  };

  const toggleFavorite = (
    tripId
  ) => {
    setFavorites(
      (current) => {
        if (
          current.includes(
            tripId
          )
        ) {
          showToast(
            "Removed from favorites"
          );

          return current.filter(
            (id) =>
              id !== tripId
          );
        }

        showToast(
          "Added to favorites"
        );

        return [
          ...current,
          tripId
        ];
      }
    );
  };

  const openDetails = (
    trip
  ) => {
    if (!trip.id) {
      showToast(
        "Trip ID is missing"
      );
      return;
    }

    navigate(
      `/trip-details/${trip.id}`
    );
  };

  const startNewTrip = () => {
    navigate(
      "/trip-planner"
    );
  };

  const rePlanTrip = (
    trip
  ) => {
    if (!trip.id) {
      showToast(
        "Trip ID is missing"
      );
      return;
    }

    navigate(
      `/trip-details/${trip.id}?action=replan`
    );
  };

  const editTrip = (
    trip
  ) => {
    if (!trip.id) {
      showToast(
        "Trip ID is missing"
      );
      return;
    }

    navigate(
      `/trip-details/${trip.id}?action=edit`
    );
  };

  const duplicateTrip =
    async (trip) => {
      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response =
          await fetch(
            API_URL,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({
                locationType:
                  trip.locationType ||
                  "state",
                state:
                  trip.state,
                destination:
                  `${cleanDestinationName(
                    trip.destination
                  )} Copy`,
                days:
                  trip.days,
                budget:
                  trip.budget,
                interests:
                  trip.interests,
                travelType:
                  trip.travelType,
                travelPreference:
                  trip.travelPreference
              })
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to duplicate trip."
          );
        }

        showToast(
          "Trip duplicated successfully"
        );

        await loadTrips();
      } catch (err) {
        console.error(
          "Duplicate trip error:",
          err
        );

        showToast(
          err.message ||
            "Unable to duplicate trip"
        );
      }
    };

  const shareTrip = async (
    trip
  ) => {
    if (!trip) {
      showToast(
        "Create a trip first"
      );
      return;
    }

    const shareText =
      `${trip.destination} Trip\n` +
      `${trip.days} Days\n` +
      `Budget: ₹${trip.budget.toLocaleString(
        "en-IN"
      )}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title:
            `${trip.destination} Trip`,
          text:
            shareText,
          url:
            window.location.href
        });

        return;
      }

      if (
        navigator.clipboard
      ) {
        await navigator.clipboard.writeText(
          shareText
        );

        showToast(
          "Trip details copied"
        );

        return;
      }

      showToast(
        "Sharing is not available"
      );
    } catch (err) {
      if (
        err?.name !==
        "AbortError"
      ) {
        showToast(
          "Unable to share trip"
        );
      }
    }
  };

  const cancelHotelBooking =
    async (booking) => {
      if (
        !booking?.id
      ) {
        showToast(
          "Booking ID is missing"
        );
        return;
      }

      const confirmed =
        window.confirm(
          "Are you sure you want to cancel this hotel booking?"
        );

      if (!confirmed) {
        return;
      }

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response =
          await fetch(
            `${BOOKINGS_API_URL}/${booking.id}/cancel`,
            {
              method: "PATCH",
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to cancel booking."
          );
        }

        setHotelBookings(
          (current) =>
            current.map(
              (item) =>
                item.id ===
                booking.id
                  ? normalizeBooking(
                      data.booking ||
                        {
                          ...item,
                          status:
                            "Cancelled"
                        }
                    )
                  : item
            )
        );

        showToast(
          "Hotel booking cancelled successfully"
        );
      } catch (err) {
        console.error(
          "Cancel hotel booking error:",
          err
        );

        showToast(
          err.message ||
            "Unable to cancel hotel booking"
        );
      }
    };

  const openHotelBooking =
    (booking) => {
      if (!booking) {
        return;
      }

      navigate(
        "/my-trips",
        {
          state: {
            hotelBooking:
              booking
          }
        }
      );
    };

  const openFavorites = () => {
    setActiveFilter(
      "favorites"
    );

    showToast(
      "Favorite trips opened"
    );
  };

  const openRePlan = () => {
    if (!trips.length) {
      showToast(
        "Create a trip first"
      );
      return;
    }

    const trip =
      trips.find(
        (item) =>
          item.status ===
          "upcoming"
      ) ||
      trips[0];

    rePlanTrip(trip);
  };

  const loadWeather = async (
    trip,
    token
  ) => {
    const originalDestination =
      trip.destination ||
      "";

    const destination =
      cleanDestinationName(
        originalDestination
      );

    const state =
      cleanDestinationName(
        trip.state
      );

    const destinations = [
      destination,
      state
    ].filter(
      (
        value,
        index,
        array
      ) =>
        value &&
        array.indexOf(
          value
        ) === index
    );

    let lastError =
      "Weather information unavailable.";

    for (
      const place of destinations
    ) {
      try {
        const weatherUrl =
          `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/weather?destination=${encodeURIComponent(
            place
          )}`;

        const response =
          await fetch(
            weatherUrl,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

        const result =
          await response.json();

        if (response.ok) {
          const weatherSource =
            getWeatherSource(
              result
            );

          if (
            weatherSource
          ) {
            setLiveWeather(
              weatherSource
            );

            setWeatherError(
              ""
            );

            return;
          }
        }

        lastError =
          result?.message ||
          `Weather information unavailable for ${place}.`;
      } catch (err) {
        lastError =
          err.message ||
          "Unable to load weather information.";
      }
    }

    setLiveWeather(null);
    setWeatherError(
      lastError
    );
  };

  const loadCrowd = async (
    token
  ) => {
    try {
      const now =
        new Date();

      const date =
        `${now.getFullYear()}-${String(
          now.getMonth() + 1
        ).padStart(
          2,
          "0"
        )}-${String(
          now.getDate()
        ).padStart(
          2,
          "0"
        )}`;

      const hour =
        now.getHours();

      const crowdUrl =
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/crowd?date=${date}&hour=${hour}&placeType=tourist`;

      const response =
        await fetch(
          crowdUrl,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result?.message ||
            `Crowd API failed with status ${response.status}`
        );
      }

      const crowdSource =
        getCrowdSource(
          result
        );

      if (!crowdSource) {
        throw new Error(
          "Crowd information unavailable."
        );
      }

      setLiveCrowd({
        predictedOccupancy:
          crowdSource?.predictedOccupancy !==
          undefined
            ? Number(
                crowdSource.predictedOccupancy
              )
            : 0,
        level:
          crowdSource?.level ||
          "Unknown",
        status:
          crowdSource?.status ||
          "No status available",
        recommendation:
          crowdSource?.recommendation ||
          "No crowd recommendation available.",
        confidence:
          crowdSource?.confidence ||
          "Low"
      });

      setCrowdError("");
    } catch (err) {
      console.error(
        "Crowd API error:",
        err
      );

      setLiveCrowd(null);

      setCrowdError(
        err.message ||
          "Unable to load crowd information."
      );
    }
  };

  const loadLiveUpdates =
    async (trip) => {
      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        navigate("/login");
        return;
      }

      setLiveLoading(
        true
      );

      setLiveError("");
      setWeatherError("");
      setCrowdError("");
      setLiveWeather(
        null
      );
      setLiveCrowd(
        null
      );

      try {
        await Promise.allSettled(
          [
            loadWeather(
              trip,
              token
            ),
            loadCrowd(
              token
            )
          ]
        );
      } catch (err) {
        console.error(
          "Live updates error:",
          err
        );

        setLiveError(
          err.message ||
            "Unable to load live updates."
        );
      } finally {
        setLiveLoading(
          false
        );
      }
    };

  const openLiveUpdates =
    () => {
      if (!trips.length) {
        showToast(
          "Create a trip first"
        );
        return;
      }

      const trip =
        trips.find(
          (item) =>
            item.status ===
            "ongoing"
        ) ||
        trips.find(
          (item) =>
            item.status ===
            "upcoming"
        ) ||
        trips[0];

      setLiveUpdateTrip(
        trip
      );

      setShowLiveUpdates(
        true
      );

      loadLiveUpdates(
        trip
      );
    };

  const refreshLiveUpdates =
    () => {
      if (
        !liveUpdateTrip
      ) {
        return;
      }

      loadLiveUpdates(
        liveUpdateTrip
      );
    };

  const getCrowdClass =
    () => {
      const level =
        liveCrowd?.level?.toLowerCase();

      if (
        level === "low" ||
        level === "very low"
      ) {
        return "crowd-low";
      }

      if (
        level ===
        "moderate"
      ) {
        return "crowd-moderate";
      }

      if (
        level === "high" ||
        level === "very high"
      ) {
        return "crowd-high";
      }

      return "crowd-unknown";
    };

  const openShareTrips =
    async () => {
      if (!trips.length) {
        showToast(
          "Create a trip first"
        );
        return;
      }

      await shareTrip(
        trips[0]
      );
    };

  const openTripHistory =
    () => {
      setActiveFilter(
        "completed"
      );

      showToast(
        "Trip history opened"
      );
    };

  const savePreferences =
    () => {
      localStorage.setItem(
        "aiTripPlannerPreferences",
        JSON.stringify(
          preferences
        )
      );

      setShowPreferences(
        false
      );

      showToast(
        "Preferences saved"
      );
    };

  const getStatusLabel =
    (status) => {
      if (
        status ===
        "completed"
      ) {
        return "Completed";
      }

      if (
        status ===
        "ongoing"
      ) {
        return "Ongoing";
      }

      if (
        status ===
        "cancelled"
      ) {
        return "Cancelled";
      }

      return "Upcoming";
    };

  const filteredTrips =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return trips.filter(
        (trip) => {
          const matchesSearch =
            !query ||
            trip.destination
              .toLowerCase()
              .includes(query) ||
            trip.state
              .toLowerCase()
              .includes(query) ||
            trip.interests.some(
              (interest) =>
                String(
                  interest
                )
                  .toLowerCase()
                  .includes(query)
            );

          if (
            !matchesSearch
          ) {
            return false;
          }

          if (
            activeFilter ===
            "favorites"
          ) {
            return favorites.includes(
              trip.id
            );
          }

          if (
            activeFilter ===
            "upcoming"
          ) {
            return (
              trip.status ===
              "upcoming"
            );
          }

          if (
            activeFilter ===
            "ongoing"
          ) {
            return (
              trip.status ===
              "ongoing"
            );
          }

          if (
            activeFilter ===
            "completed"
          ) {
            return (
              trip.status ===
              "completed"
            );
          }

          return true;
        }
      );
    }, [
      trips,
      search,
      activeFilter,
      favorites
    ]);

  const filteredHotelBookings =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return hotelBookings.filter(
        (booking) => {
          const searchableText =
            [
              booking.hotelName,
              booking.destination,
              booking.state,
              booking.roomType,
              booking.guestName,
              booking.bookingReference,
              booking.status
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();

          const matchesSearch =
            !query ||
            searchableText.includes(
              query
            );

          if (
            !matchesSearch
          ) {
            return false;
          }

          if (
            activeFilter ===
            "favorites"
          ) {
            return false;
          }

          if (
            activeFilter ===
            "upcoming"
          ) {
            return (
              booking.status ===
              "upcoming"
            );
          }

          if (
            activeFilter ===
            "ongoing"
          ) {
            return (
              booking.status ===
              "ongoing"
            );
          }

          if (
            activeFilter ===
            "completed"
          ) {
            return (
              booking.status ===
              "completed"
            );
          }

          return true;
        }
      );
    }, [
      hotelBookings,
      search,
      activeFilter
    ]);

  const statistics =
    useMemo(() => {
      return {
        total:
          trips.length +
          hotelBookings.length,

        upcoming:
          trips.filter(
            (trip) =>
              trip.status ===
              "upcoming"
          ).length +
          hotelBookings.filter(
            (booking) =>
              booking.status ===
              "upcoming"
          ).length,

        ongoing:
          trips.filter(
            (trip) =>
              trip.status ===
              "ongoing"
          ).length +
          hotelBookings.filter(
            (booking) =>
              booking.status ===
              "ongoing"
          ).length,

        completed:
          trips.filter(
            (trip) =>
              trip.status ===
              "completed"
          ).length +
          hotelBookings.filter(
            (booking) =>
              booking.status ===
              "completed"
          ).length,

        favorites:
          trips.filter(
            (trip) =>
              favorites.includes(
                trip.id
              )
          ).length,

        hotelBookings:
          hotelBookings.length
      };
    }, [
      trips,
      hotelBookings,
      favorites
    ]);

  const averageHealth =
    trips.length
      ? Math.round(
          trips.reduce(
            (sum, trip) =>
              sum +
              trip.health,
            0
          ) / trips.length
        )
      : 0;

  const showNormalTrips =
    activeFilter !==
    "favorites";

  const hasFilteredContent =
    filteredTrips.length >
      0 ||
    filteredHotelBookings.length >
      0;

  return (
    <div className="my-trips-page">
      <NavigationBar />

      <main className="my-trips-shell">
        <aside className="trips-intro-panel">
          <div className="intro-image">
            <img
              src="/images/trips/travel-cover.jpg"
              alt="Travel destination"
              onError={(event) => {
                event.currentTarget.src =
                  destinationImages.default;
              }}
            />

            <div className="intro-overlay" />

            <div className="intro-content">
              <div className="intro-icon">
                Saved
              </div>

              <h1>
                Save Your Trips
              </h1>

              <p>
                Keep your travel plans
                safe, organized and ready
                whenever you want to explore.
              </p>
            </div>
          </div>

          <div className="intro-feature-list">
            <button
              type="button"
              className="intro-feature"
              onClick={
                openFavorites
              }
            >
              <span>
                Saved
              </span>

              <div>
                <strong>
                  Favorites
                </strong>

                <small>
                  Quick access to your
                  favorite trips
                </small>
              </div>
            </button>

            <button
              type="button"
              className="intro-feature"
              onClick={
                openRePlan
              }
            >
              <span>
                Plan
              </span>

              <div>
                <strong>
                  AI Re-plan
                </strong>

                <small>
                  Modify or create a new
                  plan
                </small>
              </div>
            </button>

            <button
              type="button"
              className="intro-feature"
              onClick={
                openLiveUpdates
              }
            >
              <span>
                Live
              </span>

              <div>
                <strong>
                  Live Updates
                </strong>

                <small>
                  Weather, crowd and
                  travel alerts
                </small>
              </div>
            </button>

            <button
              type="button"
              className="intro-feature"
              onClick={
                openShareTrips
              }
            >
              <span>
                Share
              </span>

              <div>
                <strong>
                  Share Trips
                </strong>

                <small>
                  Share plans with friends
                  and family
                </small>
              </div>
            </button>

            <button
              type="button"
              className="intro-feature"
              onClick={
                openTripHistory
              }
            >
              <span>
                History
              </span>

              <div>
                <strong>
                  Trip History
                </strong>

                <small>
                  Keep your previous
                  travel plans
                </small>
              </div>
            </button>
          </div>

          <button
            type="button"
            className="create-trip-button"
            onClick={
              startNewTrip
            }
          >
            <span>
              +
            </span>

            Create New Trip

            <b>
              →
            </b>
          </button>
        </aside>

        <section className="trips-main-panel">
          <div className="trips-heading">
            <div>
              <span className="heading-kicker">
                YOUR JOURNEY
              </span>

              <h2>
                My Trips
              </h2>

              <p>
                Manage, edit and revisit
                your travel plans and hotel
                reservations.
              </p>
            </div>

            <button
              type="button"
              className="new-trip-top-button"
              onClick={
                startNewTrip
              }
            >
              + New Trip
            </button>
          </div>

          <div className="trip-search-row">
            <div className="trip-search">
              <span>
                Search
              </span>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search by destination, hotel, booking reference or interest..."
              />
            </div>

            <button
              type="button"
              className="filter-button"
              onClick={() => {
                const filters = [
                  "all",
                  "upcoming",
                  "ongoing",
                  "completed",
                  "favorites"
                ];

                const currentIndex =
                  filters.indexOf(
                    activeFilter
                  );

                setActiveFilter(
                  filters[
                    (currentIndex +
                      1) %
                      filters.length
                  ]
                );
              }}
            >
              Filter

              <span>
                ⌄
              </span>
            </button>
          </div>

          <div className="filter-tabs">
            <button
              type="button"
              className={
                activeFilter ===
                "all"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(
                  "all"
                )
              }
            >
              All

              <span>
                {statistics.total}
              </span>
            </button>

            <button
              type="button"
              className={
                activeFilter ===
                "upcoming"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(
                  "upcoming"
                )
              }
            >
              Upcoming

              <span>
                {statistics.upcoming}
              </span>
            </button>

            <button
              type="button"
              className={
                activeFilter ===
                "ongoing"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(
                  "ongoing"
                )
              }
            >
              Ongoing

              <span>
                {statistics.ongoing}
              </span>
            </button>

            <button
              type="button"
              className={
                activeFilter ===
                "completed"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(
                  "completed"
                )
              }
            >
              Completed

              <span>
                {statistics.completed}
              </span>
            </button>

            <button
              type="button"
              className={
                activeFilter ===
                "favorites"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(
                  "favorites"
                )
              }
            >
              Favorites

              <span>
                {statistics.favorites}
              </span>
            </button>
          </div>

          {loading &&
            bookingLoading && (
              <div className="trips-loading">
                <div className="loading-spinner" />

                <p>
                  Loading your trips and bookings...
                </p>
              </div>
            )}

          {!loading &&
            error && (
              <div className="trips-error">
                <strong>
                  Unable to load trips
                </strong>

                <p>
                  {error}
                </p>

                <button
                  type="button"
                  onClick={
                    loadAllData
                  }
                >
                  Try Again
                </button>
              </div>
            )}

          {!loading &&
            !error &&
            bookingError && (
              <div className="trips-error">
                <strong>
                  Hotel bookings could not be loaded
                </strong>

                <p>
                  {bookingError}
                </p>

                <button
                  type="button"
                  onClick={
                    loadHotelBookings
                  }
                >
                  Try Again
                </button>
              </div>
            )}

          {!loading &&
            !error &&
            !hasFilteredContent && (
              <div className="empty-trips">
                <div className="empty-icon">
                  Trips
                </div>

                <h3>
                  {trips.length ===
                    0 &&
                  hotelBookings.length ===
                    0
                    ? "No saved trips or bookings yet"
                    : "No trips found"}
                </h3>

                <p>
                  {trips.length ===
                    0 &&
                  hotelBookings.length ===
                    0
                    ? "Create a travel plan or reserve a hotel and it will appear here."
                    : "Try another search or change the selected filter."}
                </p>

                {trips.length ===
                  0 &&
                  hotelBookings.length ===
                    0 && (
                    <button
                      type="button"
                      onClick={
                        startNewTrip
                      }
                    >
                      Create Your First
                      Trip
                    </button>
                  )}
              </div>
            )}

          {!loading &&
            !error &&
            hasFilteredContent && (
              <div className="trip-list">
                {showNormalTrips &&
                  filteredTrips.map(
                    (trip) => {
                      const health =
                        trip.health;

                      const isFavorite =
                        favorites.includes(
                          trip.id
                        );

                      return (
                        <article
                          className="trip-card"
                          key={
                            trip.id
                          }
                        >
                          <div className="trip-card-top">
                            <div className="trip-image-wrap">
                              <img
                                src={
                                  trip.image
                                }
                                alt={
                                  trip.destination
                                }
                                onError={(
                                  event
                                ) => {
                                  event.currentTarget.src =
                                    destinationImages.default;
                                }}
                              />

                              <span
                                className={`trip-status status-${trip.status}`}
                              >
                                {getStatusLabel(
                                  trip.status
                                )}
                              </span>

                              <button
                                type="button"
                                className={`favorite-button ${
                                  isFavorite
                                    ? "is-favorite"
                                    : ""
                                }`}
                                onClick={() =>
                                  toggleFavorite(
                                    trip.id
                                  )
                                }
                                aria-label="Favorite trip"
                              >
                                {isFavorite
                                  ? "Saved"
                                  : "Save"}
                              </button>
                            </div>

                            <div className="trip-card-info">
                              <div className="trip-title-row">
                                <div>
                                  <h3>
                                    {
                                      trip.destination
                                    }{" "}
                                    Trip
                                  </h3>

                                  <p className="trip-location">
                                    {trip.state
                                      ? `${trip.destination}, ${trip.state}`
                                      : trip.destination}
                                  </p>
                                </div>

                                <div className="trip-health-mini">
                                  <span>
                                    Trip Health
                                  </span>

                                  <strong>
                                    {health}%
                                  </strong>

                                  <div className="health-track">
                                    <span
                                      style={{
                                        width: `${health}%`
                                      }}
                                    />
                                  </div>

                                  <small
                                    className={
                                      health >=
                                      80
                                        ? "health-good"
                                        : "health-review"
                                    }
                                  >
                                    {getHealthLabel(
                                      health
                                    )}
                                  </small>
                                </div>
                              </div>

                              <div className="trip-meta">
                                <span>
                                  <b>
                                    Date
                                  </b>

                                  {formatDate(
                                    trip.createdAt
                                  )}
                                </span>

                                <span>
                                  <b>
                                    Duration
                                  </b>

                                  {trip.days ||
                                    0}{" "}
                                  Days
                                </span>

                                <span>
                                  <b>
                                    Budget
                                  </b>

                                  {trip.budget
                                    ? `₹${trip.budget.toLocaleString(
                                        "en-IN"
                                      )}`
                                    : "Not set"}
                                </span>
                              </div>

                              <div className="trip-insights">
                                <div>
                                  <span className="insight-icon weather">
                                    Plan
                                  </span>

                                  <p>
                                    <small>
                                      Planning
                                    </small>

                                    <strong>
                                      {trip.travelPreference ||
                                        "Personalized"}
                                    </strong>
                                  </p>
                                </div>

                                <div>
                                  <span className="insight-icon crowd">
                                    Interest
                                  </span>

                                  <p>
                                    <small>
                                      Interests
                                    </small>

                                    <strong>
                                      {trip
                                        .interests
                                        .length
                                        ? `${trip.interests.length} selected`
                                        : "Not selected"}
                                    </strong>
                                  </p>
                                </div>

                                <div>
                                  <span className="insight-icon places">
                                    Plan
                                  </span>

                                  <p>
                                    <small>
                                      Trip Plan
                                    </small>

                                    <strong>
                                      {trip.itinerary
                                        ? "Ready"
                                        : "Available"}
                                    </strong>
                                  </p>
                                </div>
                              </div>

                              <div className="trip-actions">
                                <button
                                  type="button"
                                  className="primary-action"
                                  onClick={() =>
                                    openDetails(
                                      trip
                                    )
                                  }
                                >
                                  View Details

                                  <span>
                                    →
                                  </span>
                                </button>

                                <button
                                  type="button"
                                  className="secondary-action"
                                  onClick={() =>
                                    rePlanTrip(
                                      trip
                                    )
                                  }
                                >
                                  AI Re-plan
                                </button>

                                <button
                                  type="button"
                                  className="secondary-action"
                                  onClick={() =>
                                    editTrip(
                                      trip
                                    )
                                  }
                                >
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  className="secondary-action"
                                  onClick={() =>
                                    shareTrip(
                                      trip
                                    )
                                  }
                                >
                                  Share
                                </button>

                                <button
                                  type="button"
                                  className="more-action"
                                  onClick={() =>
                                    duplicateTrip(
                                      trip
                                    )
                                  }
                                  title="Duplicate trip"
                                >
                                  More
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    }
                  )}

                {filteredHotelBookings.length >
                  0 && (
                  <div className="hotel-bookings-section">
                    <div className="hotel-bookings-heading">
                      <div>
                        <span className="heading-kicker">
                          HOTEL RESERVATIONS
                        </span>

                        <h2>
                          Your Hotel Bookings
                        </h2>

                        <p>
                          Manage your confirmed hotel reservations.
                        </p>
                      </div>

                      <span className="hotel-booking-count">
                        {
                          filteredHotelBookings.length
                        }{" "}
                        Booking
                        {filteredHotelBookings.length !==
                        1
                          ? "s"
                          : ""}
                      </span>
                    </div>

                    <div className="hotel-booking-list">
                      {filteredHotelBookings.map(
                        (booking) => (
                          <article
                            className="hotel-booking-card"
                            key={
                              booking.id
                            }
                          >
                            <div className="hotel-booking-image">
                              <img
                                src={
                                  booking.image
                                }
                                alt={
                                  booking.hotelName
                                }
                                onError={(
                                  event
                                ) => {
                                  event.currentTarget.src =
                                    destinationImages.default;
                                }}
                              />

                              <span
                                className={`hotel-booking-status hotel-status-${booking.status}`}
                              >
                                {getStatusLabel(
                                  booking.status
                                )}
                              </span>
                            </div>

                            <div className="hotel-booking-content">
                              <div className="hotel-booking-title-row">
                                <div>
                                  <span className="hotel-booking-label">
                                    HOTEL RESERVATION
                                  </span>

                                  <h3>
                                    {
                                      booking.hotelName
                                    }
                                  </h3>

                                  <p>
                                    {booking.destination ||
                                      "Location not available"}

                                    {booking.state
                                      ? `, ${booking.state}`
                                      : ""}
                                  </p>
                                </div>

                                <div className="hotel-reference">
                                  <span>
                                    Booking Reference
                                  </span>

                                  <strong>
                                    {
                                      booking.bookingReference
                                    }
                                  </strong>
                                </div>
                              </div>

                              <div className="hotel-booking-details">
                                <div>
                                  <span>
                                    Check-in
                                  </span>

                                  <strong>
                                    {formatBookingDate(
                                      booking.checkIn
                                    )}
                                  </strong>
                                </div>

                                <div>
                                  <span>
                                    Check-out
                                  </span>

                                  <strong>
                                    {formatBookingDate(
                                      booking.checkOut
                                    )}
                                  </strong>
                                </div>

                                <div>
                                  <span>
                                    Guests
                                  </span>

                                  <strong>
                                    {
                                      booking.guests
                                    }
                                  </strong>
                                </div>

                                <div>
                                  <span>
                                    Rooms
                                  </span>

                                  <strong>
                                    {
                                      booking.rooms
                                    }
                                  </strong>
                                </div>
                              </div>

                              <div className="hotel-booking-extra">
                                <div>
                                  <span>
                                    Room Type
                                  </span>

                                  <strong>
                                    {booking.roomType ||
                                      "Not available"}
                                  </strong>
                                </div>

                                <div>
                                  <span>
                                    Guest
                                  </span>

                                  <strong>
                                    {booking.guestName ||
                                      "Not available"}
                                  </strong>
                                </div>

                                <div>
                                  <span>
                                    Category
                                  </span>

                                  <strong>
                                    Hotel
                                  </strong>
                                </div>
                              </div>

                              <div className="hotel-booking-actions">
                                <button
                                  type="button"
                                  className="primary-action"
                                  onClick={() =>
                                    openHotelBooking(
                                      booking
                                    )
                                  }
                                >
                                  Booking Details
                                </button>

                                {booking.status !==
                                  "cancelled" &&
                                  booking.status !==
                                    "completed" && (
                                    <button
                                      type="button"
                                      className="hotel-cancel-button"
                                      onClick={() =>
                                        cancelHotelBooking(
                                          booking
                                        )
                                      }
                                    >
                                      Cancel Booking
                                    </button>
                                  )}
                              </div>
                            </div>
                          </article>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
        </section>

        <aside className="trip-intelligence-panel">
          <div className="intelligence-card">
            <div className="intelligence-header">
              <div className="intelligence-icon">
                Trip
              </div>

              <div>
                <h3>
                  Trip Intelligence
                </h3>

                <p>
                  Your travel overview
                </p>
              </div>
            </div>

            <div className="statistics-grid">
              <div>
                <strong>
                  {statistics.total}
                </strong>

                <span>
                  Total Plans
                </span>
              </div>

              <div>
                <strong>
                  {statistics.upcoming}
                </strong>

                <span>
                  Upcoming
                </span>
              </div>

              <div>
                <strong>
                  {statistics.ongoing}
                </strong>

                <span>
                  Ongoing
                </span>
              </div>

              <div>
                <strong>
                  {statistics.hotelBookings}
                </strong>

                <span>
                  Hotel Bookings
                </span>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-title">
              <h3>
                Trip Health Overview
              </h3>

              <button
                type="button"
                onClick={() =>
                  setActiveFilter(
                    "all"
                  )
                }
              >
                ›
              </button>
            </div>

            <div className="health-overview">
              <div
                className="health-circle"
                style={{
                  background: `radial-gradient(circle, #ffffff 56%, transparent 58%), conic-gradient(#32bd9b 0 ${averageHealth}%, #e7edf5 ${averageHealth}% 100%)`
                }}
              >
                <span>
                  {averageHealth}%
                </span>
              </div>

              <div>
                <strong>
                  {trips.length
                    ? averageHealth >=
                      80
                      ? "Good"
                      : "Needs Review"
                    : "Start planning"}
                </strong>

                <p>
                  {trips.length
                    ? "Your saved plans are organized and ready to review."
                    : "Create a trip to start your travel dashboard."}
                </p>
              </div>
            </div>
          </div>

          <div className="quick-actions-card">
            <h3>
              Quick Actions
            </h3>

            <button
              type="button"
              onClick={
                startNewTrip
              }
            >
              <span>
                +
              </span>

              <div>
                <strong>
                  Create New Trip
                </strong>

                <small>
                  Plan your next adventure
                </small>
              </div>

              <b>
                ›
              </b>
            </button>

            <button
              type="button"
              onClick={
                openFavorites
              }
            >
              <span>
                Saved
              </span>

              <div>
                <strong>
                  Favorite Trips
                </strong>

                <small>
                  Open your saved favorites
                </small>
              </div>

              <b>
                ›
              </b>
            </button>

            <button
              type="button"
              onClick={
                openShareTrips
              }
            >
              <span>
                Share
              </span>

              <div>
                <strong>
                  Share Trips
                </strong>

                <small>
                  Share plans with friends
                </small>
              </div>

              <b>
                ›
              </b>
            </button>

            <button
              type="button"
              onClick={() =>
                setShowPreferences(
                  true
                )
              }
            >
              <span>
                Settings
              </span>

              <div>
                <strong>
                  Preferences
                </strong>

                <small>
                  Manage travel settings
                </small>
              </div>

              <b>
                ›
              </b>
            </button>
          </div>

          <div className="travel-quote-card">
            <span>
              “
            </span>

            <p>
              Collect moments,
              <br />
              not things.
            </p>

            <div className="quote-line" />
          </div>
        </aside>
      </main>

      {showLiveUpdates && (
        <div
          className="live-updates-overlay"
          onClick={() =>
            setShowLiveUpdates(
              false
            )
          }
        >
          <div
            className="live-updates-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="live-updates-header">
              <div>
                <span>
                  LIVE TRAVEL INTELLIGENCE
                </span>

                <h2>
                  Live Updates
                </h2>

                <p>
                  {cleanDestinationName(
                    liveUpdateTrip?.destination
                  ) ||
                    "Your trip"}

                  {liveUpdateTrip?.state
                    ? `, ${liveUpdateTrip.state}`
                    : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowLiveUpdates(
                    false
                  )
                }
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="live-updates-trip-bar">
              <div>
                <strong>
                  {cleanDestinationName(
                    liveUpdateTrip?.destination
                  ) ||
                    "Trip"}
                </strong>

                <span>
                  {liveUpdateTrip?.days ||
                    0}{" "}
                  Days
                </span>
              </div>

              <button
                type="button"
                onClick={
                  refreshLiveUpdates
                }
                disabled={
                  liveLoading
                }
              >
                {liveLoading
                  ? "Refreshing..."
                  : "Refresh"}
              </button>
            </div>

            {liveLoading && (
              <div className="live-updates-loading">
                <div className="loading-spinner" />

                <h3>
                  Checking live conditions
                </h3>

                <p>
                  Fetching weather and
                  crowd information for
                  your trip.
                </p>
              </div>
            )}

            {!liveLoading && (
              <div className="live-updates-content">
                <div className="live-update-card weather-card">
                  <div className="live-update-card-header">
                    <div>
                      <span className="live-update-icon">
                        Weather
                      </span>

                      <div>
                        <small>
                          WEATHER
                        </small>

                        <h3>
                          Current Conditions
                        </h3>
                      </div>
                    </div>

                    <span className="live-status-dot">
                      Live
                    </span>
                  </div>

                  {weatherError ? (
                    <div className="live-service-error">
                      <strong>
                        Weather unavailable
                      </strong>

                      <p>
                        {weatherError}
                      </p>

                      <button
                        type="button"
                        onClick={
                          refreshLiveUpdates
                        }
                      >
                        Try Again
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="weather-main-value">
                        {getWeatherTemperature(
                          liveWeather
                        )}
                      </div>

                      <p className="weather-condition">
                        {getWeatherCondition(
                          liveWeather
                        )}
                      </p>

                      <div className="weather-details">
                        <div>
                          <span>
                            Humidity
                          </span>

                          <strong>
                            {getWeatherHumidity(
                              liveWeather
                            )}
                          </strong>
                        </div>

                        <div>
                          <span>
                            Wind
                          </span>

                          <strong>
                            {getWeatherWind(
                              liveWeather
                            )}
                          </strong>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="live-update-card crowd-card">
                  <div className="live-update-card-header">
                    <div>
                      <span className="live-update-icon">
                        Crowd
                      </span>

                      <div>
                        <small>
                          CROWD
                        </small>

                        <h3>
                          Crowd Conditions
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`crowd-level ${getCrowdClass()}`}
                    >
                      {liveCrowd?.level ||
                        "Unknown"}
                    </span>
                  </div>

                  {crowdError ? (
                    <div className="live-service-error">
                      <strong>
                        Crowd information unavailable
                      </strong>

                      <p>
                        {crowdError}
                      </p>

                      <button
                        type="button"
                        onClick={
                          refreshLiveUpdates
                        }
                      >
                        Try Again
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="crowd-score-row">
                        <div>
                          <strong>
                            {liveCrowd?.predictedOccupancy ??
                              0}
                            %
                          </strong>

                          <span>
                            Predicted occupancy
                          </span>
                        </div>

                        <div className="crowd-progress">
                          <span
                            style={{
                              width: `${Math.min(
                                Number(
                                  liveCrowd?.predictedOccupancy ||
                                    0
                                ),
                                100
                              )}%`
                            }}
                          />
                        </div>
                      </div>

                      <div className="crowd-status">
                        <strong>
                          {liveCrowd?.status ||
                            "No status available"}
                        </strong>

                        <p>
                          {liveCrowd?.recommendation ||
                            "No recommendation available."}
                        </p>
                      </div>

                      <small className="crowd-confidence">
                        Confidence:{" "}
                        {liveCrowd?.confidence ||
                          "Low"}
                      </small>
                    </>
                  )}
                </div>

                <div className="live-update-card alert-card">
                  <div className="live-update-card-header">
                    <div>
                      <span className="live-update-icon">
                        Alert
                      </span>

                      <div>
                        <small>
                          TRAVEL ALERT
                        </small>

                        <h3>
                          Trip Safety Check
                        </h3>
                      </div>
                    </div>

                    <span className="alert-status">
                      Checked
                    </span>
                  </div>

                  <div className="alert-message">
                    {liveCrowd?.level?.toLowerCase() ===
                      "high" ||
                    liveCrowd?.level?.toLowerCase() ===
                      "very high" ? (
                      <>
                        <strong>
                          High crowd conditions
                        </strong>

                        <p>
                          Consider visiting
                          during a less
                          crowded period.
                        </p>
                      </>
                    ) : (
                      <>
                        <strong>
                          No major crowd alert
                        </strong>

                        <p>
                          Current crowd
                          conditions are
                          within the
                          available
                          prediction range.
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div className="live-update-footer">
                  <span>
                    Last checked just now
                  </span>

                  <button
                    type="button"
                    onClick={
                      refreshLiveUpdates
                    }
                  >
                    Update Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showPreferences && (
        <div
          className="preferences-overlay"
          onClick={() =>
            setShowPreferences(
              false
            )
          }
        >
          <div
            className="preferences-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="preferences-header">
              <div>
                <span>
                  TRAVEL SETTINGS
                </span>

                <h2>
                  Preferences
                </h2>

                <p>
                  Manage your trip alerts
                  and travel notifications.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowPreferences(
                    false
                  )
                }
              >
                ×
              </button>
            </div>

            <div className="preference-list">
              <label className="preference-item">
                <div>
                  <strong>
                    Notifications
                  </strong>

                  <small>
                    Receive important trip
                    notifications.
                  </small>
                </div>

                <input
                  type="checkbox"
                  checked={
                    preferences.notifications
                  }
                  onChange={(event) =>
                    setPreferences(
                      (current) => ({
                        ...current,
                        notifications:
                          event
                            .target
                            .checked
                      })
                    )
                  }
                />
              </label>

              <label className="preference-item">
                <div>
                  <strong>
                    Weather Alerts
                  </strong>

                  <small>
                    Get weather information
                    for your trips.
                  </small>
                </div>

                <input
                  type="checkbox"
                  checked={
                    preferences.weatherAlerts
                  }
                  onChange={(event) =>
                    setPreferences(
                      (current) => ({
                        ...current,
                        weatherAlerts:
                          event
                            .target
                            .checked
                      })
                    )
                  }
                />
              </label>

              <label className="preference-item">
                <div>
                  <strong>
                    Crowd Alerts
                  </strong>

                  <small>
                    Receive crowd condition
                    updates.
                  </small>
                </div>

                <input
                  type="checkbox"
                  checked={
                    preferences.crowdAlerts
                  }
                  onChange={(event) =>
                    setPreferences(
                      (current) => ({
                        ...current,
                        crowdAlerts:
                          event
                            .target
                            .checked
                      })
                    )
                  }
                />
              </label>

              <label className="preference-item">
                <div>
                  <strong>
                    Trip Reminders
                  </strong>

                  <small>
                    Keep track of upcoming
                    travel plans.
                  </small>
                </div>

                <input
                  type="checkbox"
                  checked={
                    preferences.tripReminders
                  }
                  onChange={(event) =>
                    setPreferences(
                      (current) => ({
                        ...current,
                        tripReminders:
                          event
                            .target
                            .checked
                      })
                    )
                  }
                />
              </label>
            </div>

            <div className="preferences-actions">
              <button
                type="button"
                className="preferences-cancel"
                onClick={() =>
                  setShowPreferences(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="preferences-save"
                onClick={
                  savePreferences
                }
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="trip-toast">
          <span>
            Status
          </span>

          {toast}
        </div>
      )}
    </div>
  );
}

export default MyTrips;

