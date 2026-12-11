
import { useNavigate } from "react-router-dom";

import "./App.css";
import "./pages/TravelPreparation.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import TravelPreparation from "./pages/TravelPreparation";
import NavigationBar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Registration from "./pages/Registration";

import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";

import TripPlanner from "./pages/TripPlanner";
import Explore from "./pages/Explore";
import MyTrips from "./pages/MyTrips";
import TripDetails from "./pages/TripDetails";

import SmartBudgetPlanner from "./pages/SmartBudgetPlanner";
import InteractiveMap from "./pages/InteractiveMap";
import AIPlanningCard from "./components/AIPlanningCard";

import HotelDetails from "./pages/HotelDetails";
import HotelBooking from "./pages/HotelBooking";
import BookingConfirmation from "./pages/BookingConfirmation";

import DestinationDiscover from "./pages/DestinationDiscover";
import AiTravelBuddy from "./pages/AiTravelBuddy";

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "💰",
      title: "Smart Budget Planning",
      text:
        "Plan your trip expenses and get an estimated budget for hotels, food, transport and activities.",
      tags: ["🏨 Hotels", "🚌 Transport", "🍛 Food", "🎟️ Activities"],
    },
    {
      icon: "🗺️",
      title: "Interactive Maps",
      text:
        "Explore your destinations and planned places easily with interactive maps.",
    },
    {
      icon: "🎒",
      title: "AI Travel Preparation",
      text:
        "Get smart travel preparation suggestions based on weather, activities and your destination.",
      tags: [
        "👕 Clothing",
        "👟 Footwear",
        "🍱 Food & Drinks",
        "🧴 Essentials",
      ],
    },
    {
      icon: "🤖",
      title: "AI Travel Buddy",
      text:
        "Chat with your personal AI travel assistant. Get destination suggestions, travel guidance, packing tips and instant answers in Hindi, English or Hinglish.",
      tags: [
        "AI Assistant",
        "Hindi & English",
        "Travel Guidance",
        "Smart Suggestions",
      ],
    },
  ];

  const destinations = [
    {
      name: "Goa",
      description: "Beaches, nightlife & adventure",
      emoji: "🏖️",
    },
    {
      name: "Manali",
      description: "Mountains, snow & nature",
      emoji: "🏔️",
    },
    {
      name: "Jaipur",
      description: "Royal palaces & rich culture",
      emoji: "🏰",
    },
    {
      name: "Kerala",
      description: "Backwaters, beaches & greenery",
      emoji: "🌴",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: "📝",
      title: "Tell Us Your Preferences",
      text:
        "Discover destinations across India, explore location details and choose where you want to travel.",
    },
    {
      number: "02",
      icon: "✨",
      title: "Let AI Plan Your Trip",
      text:
        "Our AI creates a personalized day-by-day itinerary for you.",
    },
    {
      number: "03",
      icon: "✈️",
      title: "Enjoy Your Journey",
      text:
        "Follow your itinerary, explore new places and enjoy your trip.",
    },
  ];

  function openStep(index) {
    if (index === 0) {
      navigate("/discover-destination");
    } else if (index === 1) {
      navigate("/trip-planner");
    }
  }

  return (
    <>
      <NavigationBar />

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tag">Smart Travel Planning</p>

          <h1>
            Plan Your Perfect
            <br />
            <span>Trip With AI</span>
          </h1>

          <p className="hero-description">
            Create personalized travel itineraries,
            discover amazing places, and plan your
            journey effortlessly with AI.
          </p>

          <button
            type="button"
            className="start-btn"
            onClick={() => navigate("/trip-planner")}
          >
              Start Planning
          </button>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <p className="section-tag">WHY CHOOSE US?</p>

          <h2>
            Everything You Need for a
            <span> Perfect Trip</span>
          </h2>

          <p>
            Make your travel planning easier,
            smarter and more enjoyable.
          </p>
        </div>

        <div className="features-grid">
          <AIPlanningCard />

          {features.map((feature, index) => {
            const isBudget =
              feature.title === "Smart Budget Planning";

            const isMap =
              feature.title === "Interactive Maps";

            const isTravel =
              feature.title === "AI Travel Preparation";

            const isBuddy =
              feature.title === "AI Travel Buddy";

            function openFeature() {
              if (isBudget) {
                navigate("/budget-planner");
              } else if (isMap) {
                navigate("/maps");
              } else if (isTravel) {
                navigate("/travel-preparation");
              } else if (isBuddy) {
                navigate("/ai-travel-buddy");
              }
            }

            return (
              <div
                className={`feature-card ${
                  isBudget
                    ? "smart-budget-card"
                    : isMap
                    ? "interactive-map-card"
                    : isTravel
                    ? "travel-preparation-card"
                    : isBuddy
                    ? "ai-travel-buddy-card"
                    : ""
                }`}
                key={index}
                onClick={openFeature}
              >
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>

                {feature.tags && (
                  <div className="budget-feature-tags">
                    {feature.tags.map((tag, tagIndex) => (
                      <span key={tagIndex}>{tag}</span>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="learn-more feature-link-btn"
                  onClick={(event) => {
                    event.stopPropagation();
                    openFeature();
                  }}
                >
                  {isBudget
                    ? "Start Budget Planning →"
                    : isMap
                    ? "Explore Interactive Map →"
                    : isTravel
                    ? "Prepare for Travel →"
                    : isBuddy
                    ? "Chat with AI Buddy →"
                    : "Learn more →"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="destinations-section">
        <div className="section-heading">
          <p className="section-tag">EXPLORE INDIA</p>

          <h2>
            Popular <span>Destinations</span>
          </h2>

          <p>
            Get inspired by some of the most
            beautiful places to visit.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <div className="destination-card" key={index}>
              <div className="destination-image">
                <span>{destination.emoji}</span>
              </div>

              <div className="destination-content">
                <h3>{destination.name}</h3>

                <p>{destination.description}</p>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/trip-planner", {
                      state: {
                        destination: destination.name,
                      },
                    })
                  }
                >
                  Plan Trip →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <p className="section-tag">SIMPLE PROCESS</p>

          <h2>
            How <span>AI Trip Planner</span> Works
          </h2>

          <p>
            Planning your dream trip is easier
            than ever.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div
              className="step-card"
              key={step.number}
              onClick={() => openStep(index)}
              role={index < 2 ? "button" : undefined}
              tabIndex={index < 2 ? 0 : undefined}
              onKeyDown={(event) => {
                if (
                  index < 2 &&
                  (event.key === "Enter" || event.key === " ")
                ) {
                  event.preventDefault();
                  openStep(index);
                }
              }}
              aria-label={
                index === 0
                  ? "Open Destination Discovery"
                  : index === 1
                  ? "Open AI Trip Planner"
                  : undefined
              }
            >
              <div className="step-number">
                {step.number}
              </div>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

              {index < 2 && (
                <span className="step-action">
                  {index === 0
                    ? "Discover destinations →"
                    : "Start AI planning →"}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <p>  YOUR NEXT ADVENTURE STARTS HERE</p>

          <h2>
            Ready to Plan Your
            <br />
            Dream Trip?
          </h2>

          <p>
            Let AI create a personalized
            travel experience just for you.
          </p>

          <button
            type="button"
            className="cta-btn"
            onClick={() => navigate("/trip-planner")}
          >
            Start Planning Now
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            <h2>AI Trip Planner</h2>

            <p>
              Your intelligent travel companion
              for creating memorable journeys
              with the power of AI.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="/">Home</a>
            <a href="/explore">Explore</a>
            <a href="/my-trips">My Trips</a>
            <a href="/login">Login</a>
          </div>

          <div className="footer-links">
            <h3>Features</h3>

            <a href="#ai-planning">AI Planning</a>
            <a href="/budget-planner">Budget Planner</a>
            <a href="/maps">Interactive Maps</a>
            <a href="/my-trips">Save Trips</a>
          </div>

          <div className="footer-contact">
            <h3>Contact</h3>

            <p>📧 support@aitripplanner.com</p>
            <p>🌍 Travel smarter with AI</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 AI Trip Planner. All rights reserved.</p>
          <p>Made with ❤️ for travelers</p>
        </div>
      </footer>
    </>
  );
}

function App() {
  const token = localStorage.getItem("token");
  const adminToken = localStorage.getItem("adminToken");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            token || adminToken ? (
              <Home />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/registration"
          element={<Registration />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            adminToken ? (
              <AdminPanel />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        />

        <Route
          path="/travel-preparation"
          element={
            token ? (
              <TravelPreparation />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/trip-planner"
          element={
            token ? (
              <TripPlanner />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/discover-destination"
          element={
            token ? (
              <DestinationDiscover />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/explore"
          element={
            token ? (
              <Explore />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/my-trips"
          element={
            token ? (
              <MyTrips />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/hotel-details/:propertyId"
          element={
            token ? (
              <HotelDetails />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/hotel-booking"
          element={
            token ? (
              <HotelBooking />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/booking-confirmation"
          element={
            token ? (
              <BookingConfirmation />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/trip-details/:id"
          element={
            token ? (
              <TripDetails />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/budget-planner"
          element={
            token ? (
              <SmartBudgetPlanner />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/maps"
          element={
            token ? (
              <InteractiveMap />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/ai-travel-buddy"
          element={
            token ? (
              <AiTravelBuddy />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
