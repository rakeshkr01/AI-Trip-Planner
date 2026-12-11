import { useState } from "react";
import "./AIIntelligencePanel.css";

function AIIntelligencePanel({
  destination,
  date,
  hour = 15,
  placeType = "tourist",
  itinerary = []
}) {
  const [analysis, setAnalysis] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [bestTime, setBestTime] = useState(null);
  const [replanned, setReplanned] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bestTimeLoading, setBestTimeLoading] = useState(false);
  const [replanLoading, setReplanLoading] = useState(false);
  const [error, setError] = useState("");

  const getToken = () => localStorage.getItem("token");

  const analyzeVisit = async () => {
    if (!destination || !date) {
      setError("Destination and date are required.");
      return;
    }

    const token = getToken();

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/intelligence/analyze?destination=${encodeURIComponent(destination)}&date=${encodeURIComponent(date)}&hour=${Number(hour)}&placeType=${encodeURIComponent(placeType)}`,
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to analyze visit.");
      }

      setAnalysis(data.analysis);
      setAlerts(data.alerts || []);
    } catch (error) {
      setError(error.message || "Unable to analyze visit.");
      setAnalysis(null);
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  const calculateBestTime = async () => {
    if (!destination || !date) {
      setError("Destination and date are required.");
      return;
    }

    const token = getToken();

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setBestTimeLoading(true);
      setError("");

      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/intelligence/best-time?destination=${encodeURIComponent(destination)}&date=${encodeURIComponent(date)}&placeType=${encodeURIComponent(placeType)}`,
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to calculate best time.");
      }

      setBestTime(data.result);
    } catch (error) {
      setError(error.message || "Unable to calculate best time.");
      setBestTime(null);
    } finally {
      setBestTimeLoading(false);
    }
  };

  const replanTrip = async () => {
    if (!destination || !date || !itinerary.length) {
      setError("A destination, date and itinerary are required.");
      return;
    }

    const token = getToken();

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setReplanLoading(true);
      setError("");

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai/intelligence/replan",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
          },
          body: JSON.stringify({
            destination,
            date,
            placeType,
            itinerary
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to replan trip.");
      }

      setReplanned(data.result);
    } catch (error) {
      setError(error.message || "Unable to replan trip.");
      setReplanned(null);
    } finally {
      setReplanLoading(false);
    }
  };

  return (
    <section className="ai-intelligence-panel">
      <div className="ai-intelligence-header">
        <div>
          <span className="ai-intelligence-eyebrow">
            AI TRIP INTELLIGENCE
          </span>
          <h2>Weather, Crowd & Smart Replanning</h2>
          <p>
            Analyze your selected time and improve the itinerary using the
            available weather and crowd predictions.
          </p>
        </div>

        <div className="ai-intelligence-destination">
          <strong>{destination || "Select destination"}</strong>
          <span>{date || "Select date"}</span>
        </div>
      </div>

      <div className="ai-intelligence-actions">
        <button type="button" onClick={analyzeVisit} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Visit"}
        </button>

        <button
          type="button"
          className="secondary"
          onClick={calculateBestTime}
          disabled={bestTimeLoading}
        >
          {bestTimeLoading ? "Calculating..." : "Find Best Visit Time"}
        </button>

        <button
          type="button"
          className="secondary"
          onClick={replanTrip}
          disabled={replanLoading || !itinerary.length}
        >
          {replanLoading ? "Replanning..." : "Smart Replan"}
        </button>
      </div>

      {error && <div className="ai-intelligence-error">{error}</div>}

      {analysis && (
        <div className="ai-analysis-grid">
          <div className="ai-analysis-card">
            <span>VISIT STATUS</span>
            <strong>{analysis.status}</strong>
            <p>{analysis.recommendation}</p>
          </div>

          <div className="ai-analysis-card">
            <span>WEATHER</span>
            <strong>{analysis.weather.risk}</strong>
            <p>
              {analysis.weather.temperature}° ·{" "}
              {analysis.weather.precipitationProbability}% rain
            </p>
          </div>

          <div className="ai-analysis-card">
            <span>CROWD</span>
            <strong>{analysis.crowd.level}</strong>
            <p>
              {analysis.crowd.predictedOccupancy}/100 predicted occupancy
            </p>
          </div>

          <div className="ai-analysis-card">
            <span>AI SCORE</span>
            <strong>{analysis.score}/100</strong>
            <p>Combined weather and crowd suitability.</p>
          </div>
        </div>
      )}

      {alerts.length > 0 && (
        <div className="ai-alerts">
          <div className="ai-section-title">
            <span>SMART ALERTS</span>
            <strong>{alerts.length}</strong>
          </div>

          {alerts.map((alert, index) => (
            <div
              className={`ai-alert-row ${alert.priority}`}
              key={`${alert.type}-${index}`}
            >
              <div>
                <strong>{alert.title}</strong>
                <p>{alert.message}</p>
              </div>
              <span>{alert.priority}</span>
            </div>
          ))}
        </div>
      )}

      {bestTime && (
        <div className="ai-best-time">
          <div>
            <span>RECOMMENDED WINDOW</span>
            <strong>{bestTime.bestTime}:00</strong>
            <p>
              Score {bestTime.score}/100 · {bestTime.weatherRisk} weather ·{" "}
              {bestTime.crowdLevel} crowd
            </p>
          </div>

          <div className="ai-alternatives">
            {bestTime.alternatives.map((item) => (
              <span key={item.hour}>
                {item.hour}:00 · {item.score}
              </span>
            ))}
          </div>
        </div>
      )}

      {replanned && (
        <div className="ai-replanned">
          <div className="ai-section-title">
            <span>SMART REPLANNED ITINERARY</span>
            <strong>{replanned.itinerary.length}</strong>
          </div>

          <div className="ai-replanned-list">
            {replanned.itinerary.map((item, index) => (
              <div className="ai-replanned-item" key={index}>
                <div>
                  <strong>{item.title || item.place || `Activity ${index + 1}`}</strong>
                  <span>{item.hour}:00</span>
                </div>
                <small>{item.planningStatus}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default AIIntelligencePanel;
