import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AIPlanningCard.css";

const aiFeatures = [
  {
    number: "01",
    title: "Personalized Itinerary",
    description:
      "Builds a day-by-day plan around your destination, interests, available time and travel style.",
    theme: "blue",
    ui: "timeline",
  },
  {
    number: "02",
    title: "Interest-Based Recommendations",
    description:
      "Prioritizes experiences that match interests such as nature, adventure, food, culture and shopping.",
    theme: "purple",
    ui: "interests",
  },
  {
    number: "03",
    title: "Smart Time Scheduling",
    description:
      "Organizes activities into practical time slots while keeping the day balanced and comfortable.",
    theme: "orange",
    ui: "schedule",
  },
  {
    number: "04",
    title: "Weather Prediction",
    description:
      "Uses weather information to support better timing decisions for planned activities.",
    theme: "cyan",
    ui: "weather",
  },
  {
    number: "05",
    title: "Crowd Prediction",
    description:
      "Uses available crowd information to identify suitable and less busy visiting periods.",
    theme: "green",
    ui: "crowd",
  },
  {
    number: "06",
    title: "Weather & Crowd Alerts",
    description:
      "Provides timely warnings when weather or crowd conditions may affect a planned visit.",
    theme: "yellow",
    ui: "alerts",
  },
  {
    number: "07",
    title: "Smart Replanning",
    description:
      "Adjusts the itinerary when conditions, timing or trip preferences change.",
    theme: "indigo",
    ui: "replan",
  },
  {
    number: "08",
    title: "Alternative Place Suggestions",
    description:
      "Suggests nearby alternatives when a selected destination is temporarily unsuitable.",
    theme: "teal",
    ui: "alternatives",
  },
  {
    number: "09",
    title: "Best Visit Time",
    description:
      "Identifies more suitable visit windows using schedule, weather and crowd conditions.",
    theme: "pink",
    ui: "best-time",
  },
];

function AIPlanningCard() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!showModal) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal]);

  const openModal = (event) => {
    event?.preventDefault();
    event?.stopPropagation();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const startPlanning = () => {
    setShowModal(false);
    navigate("/trip-planner");
  };

  const renderFeatureVisual = (ui) => {
    switch (ui) {
      case "timeline":
        return (
          <div className="feature-visual timeline-visual">
            <span className="timeline-line" />
            <span className="timeline-point point-one">08:30</span>
            <span className="timeline-point point-two">11:00</span>
            <span className="timeline-point point-three">15:30</span>
            <span className="timeline-point point-four">19:00</span>
          </div>
        );

      case "interests":
        return (
          <div className="feature-visual interest-visual">
            <span>Nature</span>
            <span>Adventure</span>
            <span>Culture</span>
            <span>Food</span>
          </div>
        );

      case "schedule":
        return (
          <div className="feature-visual schedule-visual">
            <div className="schedule-clock">
              <span className="clock-hand clock-hour" />
              <span className="clock-hand clock-minute" />
              <span className="clock-center" />
            </div>
            <div className="schedule-bars">
              <span />
              <span />
              <span />
            </div>
          </div>
        );

      case "weather":
        return (
          <div className="feature-visual weather-visual">
            <div className="weather-temp">
              <strong>22°</strong>
              <span>Clear</span>
            </div>
            <div className="weather-chart">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        );

      case "crowd":
        return (
          <div className="feature-visual crowd-visual">
            <div className="crowd-meter">
              <span className="crowd-fill" />
            </div>
            <div className="crowd-scale">
              <span>Low</span>
              <strong>Good time</strong>
              <span>High</span>
            </div>
          </div>
        );

      case "alerts":
        return (
          <div className="feature-visual alerts-visual">
            <div className="alert-row">
              <span className="alert-mark">!</span>
              <div>
                <strong>Weather</strong>
                <small>Change detected</small>
              </div>
            </div>
            <div className="alert-row alert-secondary">
              <span className="alert-mark">!</span>
              <div>
                <strong>Crowd</strong>
                <small>Busy period ahead</small>
              </div>
            </div>
          </div>
        );

      case "replan":
        return (
          <div className="feature-visual replan-visual">
            <span className="replan-card old-plan">Plan A</span>
            <span className="replan-arrow">→</span>
            <span className="replan-card new-plan">Plan B</span>
          </div>
        );

      case "alternatives":
        return (
          <div className="feature-visual alternatives-visual">
            <div className="alternative-item">
              <span className="place-dot" />
              <div>
                <strong>Lake View</strong>
                <small>2.4 km · Low crowd</small>
              </div>
            </div>
            <div className="alternative-item">
              <span className="place-dot" />
              <div>
                <strong>City Museum</strong>
                <small>3.1 km · Indoor</small>
              </div>
            </div>
          </div>
        );

      case "best-time":
        return (
          <div className="feature-visual best-time-visual">
            <div className="time-window">
              <span>10:30</span>
              <div className="time-track">
                <i />
              </div>
              <span>12:00</span>
            </div>
            <small>Best visiting window</small>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <article
        className="ai-planning-card"
        onClick={openModal}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(event);
          }
        }}
      >
        <div className="ai-card-background" />

        <div className="ai-card-top">
          <div className="ai-symbol">
            <div className="ai-symbol-core">AI</div>
          </div>

          <span className="ai-status">
            <span className="ai-status-dot" />
            Intelligent Planning
          </span>
        </div>

        <div className="ai-card-content">
          <p className="ai-eyebrow">AI POWERED</p>

          <h3>AI-Powered Planning</h3>

          <p className="ai-card-description">
            Create an intelligent travel plan based on your destination,
            interests, time, budget and travel preferences.
          </p>

          <div className="ai-feature-preview">
            <span>Personalized Itinerary</span>
            <span>Smart Scheduling</span>
            <span>Weather Prediction</span>
            <span>Crowd Prediction</span>
          </div>

          <button
            type="button"
            className="ai-card-button"
            onClick={openModal}
          >
            <span>Explore AI Features</span>

            <span className="ai-arrow">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="m13 6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>

        <div className="ai-card-visual">
          <div className="ai-orbit ai-orbit-one" />
          <div className="ai-orbit ai-orbit-two" />

          <div className="ai-mini-panel weather-panel">
            <span className="mini-label">WEATHER</span>
            <strong>Good</strong>
            <small>Planning ready</small>
          </div>

          <div className="ai-mini-panel crowd-panel">
            <span className="mini-label">CROWD</span>
            <strong>Low</strong>
            <small>Visit window</small>
          </div>

          <div className="ai-mini-panel plan-panel">
            <span className="mini-label">PLAN</span>
            <strong>Optimized</strong>
            <small>Schedule updated</small>
          </div>

          <div className="ai-core-visual">
            <div className="ai-core-ring ring-one" />
            <div className="ai-core-ring ring-two" />
            <div className="ai-core-center">
              <span className="core-line core-line-one" />
              <span className="core-line core-line-two" />
              <span className="core-line core-line-three" />
              <span className="core-line core-line-four" />
            </div>
          </div>
        </div>
      </article>

      {showModal && (
        <div
          className="ai-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="ai-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ai-modal-close"
              onClick={closeModal}
              aria-label="Close AI features"
            >
              <span />
              <span />
            </button>

            <div className="ai-modal-header">
              <div className="ai-modal-header-copy">
                <p className="ai-modal-eyebrow">
                  INTELLIGENT TRAVEL SYSTEM
                </p>

                <h2 id="ai-modal-title">
                  AI-Powered Planning
                </h2>

                <p className="ai-modal-subtitle">
                  The intelligence layer that understands your trip,
                  evaluates changing conditions and continuously improves
                  the plan.
                </p>
              </div>

              <div className="ai-modal-badge">
                <span className="badge-dot" />
                AI ENGINE
              </div>
            </div>

            <div className="ai-flow">
              <div className="flow-item">
                <span className="flow-number">01</span>
                <div>
                  <strong>Understand</strong>
                  <small>Your preferences</small>
                </div>
              </div>

              <div className="flow-line" />

              <div className="flow-item">
                <span className="flow-number">02</span>
                <div>
                  <strong>Analyze</strong>
                  <small>Conditions & timing</small>
                </div>
              </div>

              <div className="flow-line" />

              <div className="flow-item">
                <span className="flow-number">03</span>
                <div>
                  <strong>Optimize</strong>
                  <small>Your travel plan</small>
                </div>
              </div>
            </div>

            <div className="ai-feature-grid">
              {aiFeatures.map((feature) => (
                <article
                  className={`ai-feature-item theme-${feature.theme}`}
                  key={feature.number}
                >
                  <div className="feature-card-head">
                    <div className="feature-number">
                      {feature.number}
                    </div>

                    <span className="feature-category">
                      AI FEATURE
                    </span>
                  </div>

                  <div className="feature-text">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>

                  {renderFeatureVisual(feature.ui)}
                </article>
              ))}
            </div>

            <div className="ai-modal-footer">
              <div>
                <span className="footer-kicker">
                  READY TO START?
                </span>

                <h3>
                  Build your personalized journey.
                </h3>
              </div>

              <button
                type="button"
                className="ai-start-button"
                onClick={startPlanning}
              >
                <span>Start Planning</span>

                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h13"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="m13 6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AIPlanningCard;
