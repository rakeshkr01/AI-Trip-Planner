import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function SmartBudgetPlanner() {
  const navigate = useNavigate();
  const tripSectionRef = useRef(null);

  /* =========================================================
     BASIC TRIP INPUTS
  ========================================================= */

  // No default Manali
  const [destination, setDestination] = useState("");

  const [days, setDays] = useState(2);

  // Empty initially so user can manually type budget
  const [budget, setBudget] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(null);

  /* =========================================================
     HOTEL DATA
  ========================================================= */

  const [hotelPricePerNight, setHotelPricePerNight] = useState(0);
  const [hotelName, setHotelName] = useState("");
  const [hotelLoading, setHotelLoading] = useState(false);

  /* =========================================================
     DESTINATION SEARCH
  ========================================================= */

  const [showSuggestions, setShowSuggestions] = useState(false);

  /* =========================================================
     BOOKING
  ========================================================= */

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  /* =========================================================
     EXPENSES
  ========================================================= */

  const [expenses, setExpenses] = useState({
    hotel: 0,
    transport: 0,
    food: 0,
    historical: 0,
    nature: 0,
    adventure: 0,
    culture: 0,
    shopping: 0,
    emergency: 0,
  });

  /* =========================================================
     INDIAN STATES + UNION TERRITORIES
  ========================================================= */

  const statesAndUTs = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",

    // Union Territories
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];

  /* =========================================================
     POPULAR CITIES / TOURIST DESTINATIONS
  ========================================================= */

  const popularDestinations = [
    "Manali",
    "Goa",
    "Jaipur",
    "Ranchi",
    "Patna",
    "Mumbai",
    "Delhi",
    "Kolkata",
    "Bengaluru",
    "Kerala",
    "Agra",
    "Shimla",
    "Darjeeling",
    "Udaipur",
    "Port Blair",
  ];

  /* =========================================================
     COMBINED DESTINATION LIST
  ========================================================= */

  const destinations = useMemo(() => {
    return [
      ...new Set([
        ...statesAndUTs,
        ...popularDestinations,
      ]),
    ];
  }, []);

  /* =========================================================
     DESTINATION SEARCH FILTER
  ========================================================= */

  const filteredDestinations = useMemo(() => {
    const search = destination.trim().toLowerCase();

    // When user clicks input without typing,
    // show states/UTs first.
    if (!search) {
      return statesAndUTs.slice(0, 10);
    }

    return destinations
      .filter((item) =>
        item.toLowerCase().includes(search)
      )
      .slice(0, 10);
  }, [destination, destinations]);

  /* =========================================================
     EXPENSE CALCULATION
  ========================================================= */

  const calculateExpenses = (
    totalBudget,
    adminHotelPrice
  ) => {
    const safeBudget = Math.max(
      Number(totalBudget) || 0,
      0
    );

    if (safeBudget === 0) {
      return {
        hotel: 0,
        transport: 0,
        food: 0,
        historical: 0,
        nature: 0,
        adventure: 0,
        culture: 0,
        shopping: 0,
        emergency: 0,
      };
    }

    const hotel =
      adminHotelPrice > 0
        ? adminHotelPrice
        : Math.round(safeBudget * 0.30);

    const available = Math.max(
      safeBudget - hotel,
      0
    );

    const transport = Math.round(
      available * 0.30
    );

    const food = Math.round(
      available * 0.16
    );

    const historical = Math.round(
      available * 0.10
    );

    const nature = Math.round(
      available * 0.16
    );

    const adventure = Math.round(
      available * 0.14
    );

    const culture = Math.round(
      available * 0.08
    );

    const shopping = Math.round(
      available * 0.04
    );

    const allocated =
      hotel +
      transport +
      food +
      historical +
      nature +
      adventure +
      culture +
      shopping;

    const emergency = Math.max(
      safeBudget - allocated,
      0
    );

    return {
      hotel,
      transport,
      food,
      historical,
      nature,
      adventure,
      culture,
      shopping,
      emergency,
    };
  };

  /* =========================================================
     LOAD HOTEL PRICE FROM ADMIN
  ========================================================= */

  useEffect(() => {
    let cancelled = false;

    const loadHotelPrice = async () => {
      const destinationName =
        destination.trim().toLowerCase();

      // Do not load hotel when destination is empty.
      if (!destinationName) {
        setHotelPricePerNight(0);
        setHotelName("");
        setHotelLoading(false);
        return;
      }

      setHotelLoading(true);

      try {
        const response = await fetch(
          "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to load hotels"
          );
        }

        const hotelList = Array.isArray(data)
          ? data
          : Array.isArray(data.hotels)
          ? data.hotels
          : [];

        const matchingHotels = hotelList
          .filter(
            (hotel) =>
              String(
                hotel.status || "Active"
              ).toLowerCase() === "active"
          )
          .filter((hotel) => {
            const location = String(
              hotel.location || ""
            )
              .trim()
              .toLowerCase();

            if (!location) {
              return false;
            }

            return (
              location === destinationName ||
              location.includes(destinationName) ||
              destinationName.includes(location)
            );
          })
          .filter(
            (hotel) =>
              Number(hotel.pricePerNight) > 0
          )
          .sort(
            (a, b) =>
              Number(a.pricePerNight) -
              Number(b.pricePerNight)
          );

        const selectedHotel =
          matchingHotels[0];

        if (!cancelled && selectedHotel) {
          setHotelPricePerNight(
            Number(
              selectedHotel.pricePerNight
            )
          );

          setHotelName(
            selectedHotel.name || "Hotel"
          );
        } else if (!cancelled) {
          setHotelPricePerNight(0);
          setHotelName("");
        }
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Hotel price fetch error:",
            error
          );

          setHotelPricePerNight(0);
          setHotelName("");
        }
      } finally {
        if (!cancelled) {
          setHotelLoading(false);
        }
      }
    };

    loadHotelPrice();

    // Refresh admin hotel price every 10 seconds
    const intervalId = setInterval(
      loadHotelPrice,
      10000
    );

    return () => {
      cancelled = true;
      clearInterval(intervalId);
    };
  }, [destination]);

  /* =========================================================
     UPDATE EXPENSES
  ========================================================= */

  useEffect(() => {
    setExpenses(
      calculateExpenses(
        budget,
        hotelPricePerNight
      )
    );
  }, [budget, hotelPricePerNight]);

  /* =========================================================
     CATEGORIES
  ========================================================= */

  const categories = [
    {
      key: "hotel",
      title: "Hotel & Accommodation",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      description:
        "Comfortable stays for your journey",
    },
    {
      key: "transport",
      title: "Transportation",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
      description:
        "Bus, train, local transport and more",
    },
    {
      key: "food",
      title: "Food & Meals",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      description:
        "Local food, restaurants and cafes",
    },
    {
      key: "historical",
      title: "Historical Places",
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
      description:
        "Explore heritage and historical places",
    },
    {
      key: "nature",
      title: "Nature",
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
      description:
        "Landscapes and scenic destinations",
    },
    {
      key: "adventure",
      title: "Adventure",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      description:
        "Trekking, camping and activities",
    },
    {
      key: "culture",
      title: "Culture",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
      description:
        "Local traditions, art and culture",
    },
    {
      key: "shopping",
      title: "Shopping",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
      description:
        "Markets, handicrafts and souvenirs",
    },
    {
      key: "emergency",
      title: "Emergency & Miscellaneous",
      image:
        "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=900&q=80",
      description:
        "Emergency reserve for unexpected expenses",
    },
  ];

  /* =========================================================
     BUDGET VALUES
  ========================================================= */

  const numericBudget =
    Number(budget) || 0;

  const totalEstimated =
    Object.values(expenses).reduce(
      (total, value) =>
        total + Number(value || 0),
      0
    );

  const remaining =
    numericBudget - totalEstimated;

  const usedPercent =
    numericBudget > 0
      ? Math.min(
          (totalEstimated /
            numericBudget) *
            100,
          100
        )
      : 0;

  /* =========================================================
     INPUT HANDLERS
  ========================================================= */

  const handleBudgetChange = (e) => {
    const value = e.target.value;

    // Allow empty input
    if (value === "") {
      setBudget("");
      return;
    }

    // Only allow positive numbers
    const numericValue = Number(value);

    if (!Number.isNaN(numericValue)) {
      setBudget(
        Math.max(numericValue, 0)
      );
    }
  };

  const handleDaysChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setDays("");
      return;
    }

    const numericValue = Number(value);

    if (!Number.isNaN(numericValue)) {
      setDays(
        Math.max(numericValue, 1)
      );
    }
  };

  const handleDestinationChange = (e) => {
    setDestination(e.target.value);
    setShowSuggestions(true);
  };

  const selectDestination = (value) => {
    setDestination(value);
    setShowSuggestions(false);
  };

  /* =========================================================
     GET SMART PLAN
  ========================================================= */

  const handleGetSmartPlan = () => {
    if (!destination.trim()) {
      setBookingResult({
        success: false,
        title: "Destination Required",
        message:
          "Please select a destination first.",
      });

      return;
    }

    if (!budget || Number(budget) <= 0) {
      setBookingResult({
        success: false,
        title: "Budget Required",
        message:
          "Please enter your total budget.",
      });

      return;
    }

    if (!days || Number(days) <= 0) {
      setBookingResult({
        success: false,
        title: "Trip Days Required",
        message:
          "Please enter valid trip days.",
      });

      return;
    }

    setSelectedCategory(null);
    setShowSuggestions(false);

    // Scroll to generated trip section
    setTimeout(() => {
      tripSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  /* =========================================================
     CATEGORY MODAL
  ========================================================= */

  const openCategory = (category) => {
    if (!destination.trim()) {
      setBookingResult({
        success: false,
        title: "Destination Required",
        message:
          "Please select a destination first.",
      });

      return;
    }

    if (!budget || Number(budget) <= 0) {
      setBookingResult({
        success: false,
        title: "Budget Required",
        message:
          "Please enter your total budget first.",
      });

      return;
    }

    setBookingResult(null);
    setSelectedCategory(category);
  };

  const closeCategory = () => {
    if (!bookingLoading) {
      setSelectedCategory(null);
    }
  };

  /* =========================================================
     BOOKING
  ========================================================= */

  const handleBook = async () => {
    if (!selectedCategory) {
      return;
    }

    if (!destination.trim()) {
      setBookingResult({
        success: false,
        title: "Booking Failed",
        message:
          "Please select a destination first.",
      });

      return;
    }

    if (!budget || Number(budget) <= 0) {
      setBookingResult({
        success: false,
        title: "Booking Failed",
        message:
          "Please enter a valid total budget.",
      });

      return;
    }

    if (!days || Number(days) <= 0) {
      setBookingResult({
        success: false,
        title: "Booking Failed",
        message:
          "Please enter valid trip days.",
      });

      return;
    }

    setBookingLoading(true);

    try {
      const token =
        localStorage.getItem("token");

      if (!token) {
        setBookingResult({
          success: false,
          title: "Login Required",
          message:
            "Please login before booking.",
        });

        setBookingLoading(false);
        return;
      }

      const savedUser = JSON.parse(
        localStorage.getItem("user") ||
          "null"
      );

      const bookingCategoryMap = {
        hotel: "Hotel",
        transport: "Transport",
        food: "Food & Meals",
        historical: "Historical Places",
        nature: "Nature",
        adventure: "Adventure",
        culture: "Culture",
        shopping: "Shopping",
        emergency:
          "Emergency & Miscellaneous",
      };

      const selectedTitle =
        selectedCategory.title;

      const selectedAmount = Number(
        expenses[selectedCategory.key] || 0
      );

      const now = new Date();

      const bookingDate =
        now.toISOString();

      const bookingTime =
        now.toLocaleTimeString(
          "en-IN",
          {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }
        );

      const userId =
        savedUser?._id ||
        savedUser?.id ||
        savedUser?.userId ||
        "";

      if (!userId) {
        setBookingResult({
          success: false,
          title: "User Not Found",
          message:
            "Please login again before booking.",
        });

        setBookingLoading(false);
        return;
      }

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            userId,

            destination:
              destination.trim(),

            category:
              bookingCategoryMap[
                selectedCategory.key
              ],

            amount:
              selectedAmount,

            totalBudget:
              Number(budget),

            days:
              Number(days),

            bookingDate,

            bookingTime,

            status: "Confirmed",
          }),
        }
      );

      const data =
        await response.json();

      if (response.ok) {
        setSelectedCategory(null);

        setBookingResult({
          success: true,

          title:
            "Booking Successful",

          message:
            `${selectedTitle} has been booked successfully for ₹${selectedAmount.toLocaleString(
              "en-IN"
            )}.`,

          reference:
            data.booking
              ?.bookingReference ||
            data.bookingReference ||
            data.reference ||
            null,
        });
      } else {
        setBookingResult({
          success: false,

          title:
            "Booking Failed",

          message:
            data.message ||
            "Unable to complete the booking.",
        });
      }
    } catch (error) {
      console.error(
        "Booking Error:",
        error
      );

      setBookingResult({
        success: false,

        title:
          "Booking Failed",

        message:
          "Unable to connect to the booking server.",
      });
    } finally {
      setBookingLoading(false);
    }
  };

  /* =========================================================
     CLOSE RESULT POPUP
  ========================================================= */

  const closeBookingResult = () => {
    setBookingResult(null);
  };

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="budget-planner-page">

      {/* =====================================================
          BACK BUTTON
      ===================================================== */}

      <button
        type="button"
        className="back-btn"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="budget-header">
        <span>
          SMART BUDGET PLANNER
        </span>

        <h1>
          Plan Your Trip Within{" "}
          <strong>
            Your Budget
          </strong>
        </h1>

        <p>
          Plan hotels, transport, food,
          places and activities according
          to your total budget.
        </p>
      </div>

      {/* =====================================================
          INPUT SECTION
      ===================================================== */}

      <div className="budget-input-card">

        {/* DESTINATION */}

        <div className="destination-input-wrapper">

          <label>
            Destination
          </label>

          <div className="destination-search-box">

            <input
              type="text"
              value={destination}
              onChange={
                handleDestinationChange
              }
              onFocus={() =>
                setShowSuggestions(true)
              }
              placeholder="Search state, union territory or city"
              autoComplete="off"
            />

            {/* SEARCH ICON */}

            <span
              className="destination-search-icon"
              aria-hidden="true"
            >
              
            </span>

          </div>

          {/* DESTINATION SUGGESTIONS */}

          {showSuggestions &&
            filteredDestinations.length >
              0 && (
              <div className="destination-suggestions">

                {filteredDestinations.map(
                  (item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() =>
                        selectDestination(
                          item
                        )
                      }
                    >
                      {item}
                    </button>
                  )
                )}

              </div>
            )}

        </div>

        {/* TRIP DAYS */}

        <div>
          <label>
            Trip Days
          </label>

          <input
            type="number"
            min="1"
            value={days}
            onChange={
              handleDaysChange
            }
            placeholder="Enter days"
          />
        </div>

        {/* TOTAL BUDGET */}

        <div>
          <label>
            Total Budget
          </label>

          <input
            type="number"
            min="0"
            value={budget}
            onChange={
              handleBudgetChange
            }
            placeholder="Enter total budget"
          />
        </div>

        {/* GET SMART PLAN */}

        <button
          type="button"
          className="plan-budget-btn"
          onClick={
            handleGetSmartPlan
          }
        >
          Get Smart Plan
        </button>

      </div>

      {/* =====================================================
          BUDGET OVERVIEW
      ===================================================== */}

      <div className="budget-overview">

        <div>
          <span>
            Total Budget
          </span>

          <strong>
            ₹
            {numericBudget.toLocaleString(
              "en-IN"
            )}
          </strong>
        </div>

        <div>
          <span>
            Estimated Total
          </span>

          <strong>
            ₹
            {totalEstimated.toLocaleString(
              "en-IN"
            )}
          </strong>
        </div>

        <div>
          <span>
            Remaining
          </span>

          <strong
            className={
              remaining < 0
                ? "danger-text"
                : "success-text"
            }
          >
            ₹
            {remaining.toLocaleString(
              "en-IN"
            )}
          </strong>
        </div>

      </div>

      {/* =====================================================
          PROGRESS
      ===================================================== */}

      <div className="budget-progress-card">

        <div className="progress-heading">

          <span>
            Budget Used
          </span>

          <strong>
            {Math.round(
              usedPercent
            )}
            %
          </strong>

        </div>

        <div className="progress-track">

          <div
            className="progress-fill"
            style={{
              width:
                `${usedPercent}%`,
            }}
          />

        </div>

        <p>
          ₹
          {totalEstimated.toLocaleString(
            "en-IN"
          )}{" "}
          / ₹
          {numericBudget.toLocaleString(
            "en-IN"
          )}
        </p>

      </div>

      {/* =====================================================
          TRIP TITLE
      ===================================================== */}

      <div
        className="budget-destination"
        ref={tripSectionRef}
      >

        <span>
          YOUR TRIP
        </span>

        <h2>
          {destination ||
            "Select Destination"}{" "}
          · {days || 0} Days
        </h2>

        <p>
          Select a category to explore
          available options within your
          allocated budget.
        </p>

      </div>

      {/* =====================================================
          CATEGORY CARDS
      ===================================================== */}

      <div className="budget-main-layout">

        <div className="budget-category-grid">

          {categories.map(
            (category) => (

              <div
                className="budget-category-card"
                key={category.key}
              >

                <div className="budget-card-image">

                  <img
                    src={category.image}
                    alt={
                      category.title
                    }
                  />

                </div>

                <div className="budget-category-content">

                  <h3>
                    {category.title}
                  </h3>

                  <p>
                    {
                      category.description
                    }
                  </p>

                  <div className="budget-card-bottom">

                    <div>

                      <strong>
                        ₹
                        {Number(
                          expenses[
                            category.key
                          ] || 0
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                      <span>

                        {category.key ===
                        "hotel"
                          ? hotelLoading
                            ? "Updating price..."
                            : hotelPricePerNight >
                              0
                            ? `${
                                hotelName ||
                                "Admin hotel"
                              } • ₹${hotelPricePerNight.toLocaleString(
                                "en-IN"
                              )}/night`
                            : "No active hotel for this destination"
                          : "Estimated"}

                      </span>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openCategory(
                          category
                        )
                      }
                    >
                      View Options
                    </button>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

        {/* =================================================
            SUMMARY PANEL
        ================================================= */}

        <div className="budget-summary-panel">

          <h2>
            Budget Overview
          </h2>

          <div className="budget-circle">

            <div>

              <strong>
                ₹
                {numericBudget.toLocaleString(
                  "en-IN"
                )}
              </strong>

              <span>
                Total Budget
              </span>

            </div>

          </div>

          <div className="budget-summary-list">

            {categories.map(
              (category) => (

                <div
                  key={
                    category.key
                  }
                >

                  <span>
                    {
                      category.title
                    }
                  </span>

                  <strong>
                    ₹
                    {Number(
                      expenses[
                        category.key
                      ] || 0
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </strong>

                </div>

              )
            )}

          </div>

          <div className="budget-summary-total">

            <div>

              <span>
                Total
              </span>

              <strong>
                ₹
                {numericBudget.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            <div>

              <span>
                Remaining
              </span>

              <strong
                className={
                  remaining < 0
                    ? "danger-text"
                    : "success-text"
                }
              >
                ₹
                {remaining.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          SMART SUGGESTIONS
      ===================================================== */}

      <div className="smart-suggestion-box">

        <h2>
          Smart Budget Suggestions
        </h2>

        <div className="suggestion-grid">

          <div>
            <p>
              Choose budget-friendly
              hotels to save money.
            </p>
          </div>

          <div>
            <p>
              Use local transport to
              reduce travel cost.
            </p>
          </div>

          <div>
            <p>
              Try local food for
              better value.
            </p>
          </div>

          <div>
            <p>
              Book activities early
              to manage your budget.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          CATEGORY BOOKING MODAL
      ===================================================== */}

      {selectedCategory && (

        <div
          className="budget-options-overlay"
          onClick={
            closeCategory
          }
        >

          <div
            className="budget-options-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              type="button"
              className="budget-modal-close"
              onClick={
                closeCategory
              }
            >
              ×
            </button>

            <img
              src={
                selectedCategory.image
              }
              alt={
                selectedCategory.title
              }
            />

            <div className="budget-modal-content">

              <span>
                {
                  selectedCategory.title
                }
              </span>

              <h2>
                {destination} Options
              </h2>

              {/* HOTEL ADMIN PRICE */}

              {selectedCategory.key ===
                "hotel" &&
                hotelPricePerNight >
                  0 && (

                  <div className="hotel-admin-price-note">

                    <strong>
                      {hotelName ||
                        "Hotel"}
                    </strong>

                    <span>
                      Admin price: ₹
                      {hotelPricePerNight.toLocaleString(
                        "en-IN"
                      )}{" "}
                      / night
                    </span>

                  </div>
                )}

              <p>
                Your allocated budget
                for this category is{" "}
                <strong>
                  ₹
                  {Number(
                    expenses[
                      selectedCategory.key
                    ] || 0
                  ).toLocaleString(
                    "en-IN"
                  )}
                </strong>
              </p>

              <div className="booking-option">

                <div>

                  <h3>
                    Recommended{" "}
                    {
                      selectedCategory.title
                    }
                  </h3>

                  <p>
                    Budget-friendly
                    option selected
                    according to your
                    allocated budget.
                  </p>

                </div>

                <strong>
                  ₹
                  {Number(
                    expenses[
                      selectedCategory.key
                    ] || 0
                  ).toLocaleString(
                    "en-IN"
                  )}
                </strong>

                <button
                  type="button"
                  onClick={
                    handleBook
                  }
                  disabled={
                    bookingLoading
                  }
                >
                  {bookingLoading
                    ? "Booking..."
                    : "Book Now"}
                </button>

              </div>

              <div className="budget-limit-info">

                This option is selected
                according to your total
                trip budget of ₹
                {numericBudget.toLocaleString(
                  "en-IN"
                )}
                .

              </div>

            </div>

          </div>

        </div>
      )}

      {/* =====================================================
          BOOKING SUCCESS / ERROR POPUP
      ===================================================== */}

      {bookingResult && (

        <div
          className="booking-result-overlay"
          onClick={
            closeBookingResult
          }
        >

          <div
            className={`booking-result-modal ${
              bookingResult.success
                ? "booking-success"
                : "booking-error"
            }`}
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              type="button"
              className="booking-result-close"
              onClick={
                closeBookingResult
              }
            >
              ×
            </button>

            <div
              className={`booking-result-icon ${
                bookingResult.success
                  ? "success-icon"
                  : "error-icon"
              }`}
            >
              {bookingResult.success
                ? "✓"
                : "!"}
            </div>

            <h2>
              {bookingResult.title}
            </h2>

            <p>
              {bookingResult.message}
            </p>

            {bookingResult.reference && (

              <div className="booking-reference-box">

                <span>
                  Booking Reference
                </span>

                <strong>
                  {
                    bookingResult.reference
                  }
                </strong>

              </div>

            )}

            <button
              type="button"
              className="booking-result-ok"
              onClick={
                closeBookingResult
              }
            >
              Done
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default SmartBudgetPlanner;