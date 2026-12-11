

import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";
import "./TripDetails.css";

const API_URL = "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/trips";

const interestOptions = [
  "Beach",
  "Food",
  "Adventure",
  "Nature",
  "Culture",
  "Historical Places",
  "Shopping",
  "Wildlife"
];

function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const action = searchParams.get("action");

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(
    action === "replan" || action === "edit"
  );

  const [formData, setFormData] = useState({
    destination: "",
    state: "",
    days: "",
    budget: "",
    interests: [],
    travelType: "",
    travelPreference: ""
  });

  useEffect(() => {
    fetchTrip();
  }, [id]);

  useEffect(() => {
    setEditMode(action === "replan" || action === "edit");
  }, [action]);

  const fetchTrip = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        const receivedTrip = data.trip;

        setTrip(receivedTrip);

        setFormData({
          destination: receivedTrip.destination || "",
          state: receivedTrip.state || "",
          days: receivedTrip.days || "",
          budget: receivedTrip.budget || "",
          interests: Array.isArray(receivedTrip.interests)
            ? receivedTrip.interests
            : [],
          travelType: receivedTrip.travelType || "",
          travelPreference: receivedTrip.travelPreference || ""
        });
      } else {
        alert(data.message || "Trip nahi mili.");
      }
    } catch (error) {
      console.error("Trip Details Error:", error);
      alert("Unable to connect to the server!");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const toggleInterest = (interest) => {
    setFormData((current) => {
      const exists = current.interests.includes(interest);

      return {
        ...current,
        interests: exists
          ? current.interests.filter(
              (item) => item !== interest
            )
          : [...current.interests, interest]
      };
    });
  };

  const saveTrip = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!formData.destination.trim()) {
      alert("Please enter destination.");
      return;
    }

    if (!formData.days || Number(formData.days) <= 0) {
      alert("Please enter valid trip days.");
      return;
    }

    if (!formData.budget || Number(formData.budget) <= 0) {
      alert("Please enter valid budget.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            destination: formData.destination,
            state: formData.state,
            days: Number(formData.days),
            budget: Number(formData.budget),
            interests: formData.interests,
            travelType: formData.travelType,
            travelPreference: formData.travelPreference
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update trip."
        );
      }

      const updatedTrip = data.trip || {
        ...trip,
        ...formData
      };

      setTrip(updatedTrip);
      setEditMode(false);

      navigate(`/trip-details/${id}`);
    } catch (error) {
      console.error("Update Trip Error:", error);
      alert(error.message || "Unable to update trip.");
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    if (trip) {
      setFormData({
        destination: trip.destination || "",
        state: trip.state || "",
        days: trip.days || "",
        budget: trip.budget || "",
        interests: Array.isArray(trip.interests)
          ? trip.interests
          : [],
        travelType: trip.travelType || "",
        travelPreference: trip.travelPreference || ""
      });
    }

    setEditMode(false);
    navigate(`/trip-details/${id}`);
  };

  if (loading) {
    return <div>Loading trip...</div>;
  }

  if (!trip) {
    return <div>Trip not found.</div>;
  }

  return (
    <>
      <Navbar />

      <section className="trip-details-page">
        <button
          className="back-btn"
          onClick={() => navigate("/my-trips")}
        >
          Back to My Trips
        </button>

        {editMode ? (
          <div className="trip-details-card">
            <div className="trip-details-icon">
              AI
            </div>

            <h1>
              {action === "replan"
                ? "AI Re-plan Trip"
                : "Edit Trip"}
            </h1>

            <p>
              Update your trip details and save the changes.
            </p>

            <div className="trip-section">
              <h2>Destination</h2>

              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleInputChange}
                placeholder="Enter destination"
              />
            </div>

            <div className="trip-section">
              <h2>State / UT</h2>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                placeholder="Enter state or UT"
              />
            </div>

            <div className="trip-section">
              <h2>Trip Duration</h2>

              <input
                type="number"
                name="days"
                value={formData.days}
                onChange={handleInputChange}
                min="1"
                placeholder="Number of days"
              />
            </div>

            <div className="trip-section">
              <h2>Budget</h2>

              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                min="1"
                placeholder="Enter budget"
              />
            </div>

            <div className="trip-section">
              <h2>Interests</h2>

              <div className="trip-interest-list">
                {interestOptions.map((interest) => {
                  const selected =
                    formData.interests.includes(interest);

                  return (
                    <button
                      type="button"
                      key={interest}
                      onClick={() =>
                        toggleInterest(interest)
                      }
                      className={
                        selected
                          ? "selected-interest"
                          : ""
                      }
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="trip-section">
              <h2>Travel Type</h2>

              <select
                name="travelType"
                value={formData.travelType}
                onChange={handleInputChange}
              >
                <option value="">
                  Select travel type
                </option>
                <option value="Solo">
                  Solo
                </option>
                <option value="Couple">
                  Couple
                </option>
                <option value="Family">
                  Family
                </option>
                <option value="Friends">
                  Friends
                </option>
              </select>
            </div>

            <div className="trip-section">
              <h2>Travel Preference</h2>

              <select
                name="travelPreference"
                value={formData.travelPreference}
                onChange={handleInputChange}
              >
                <option value="">
                  Select preference
                </option>
                <option value="Budget">
                  Budget
                </option>
                <option value="Balanced">
                  Balanced
                </option>
                <option value="Luxury">
                  Luxury
                </option>
                <option value="Adventure">
                  Adventure
                </option>
                <option value="Relaxed">
                  Relaxed
                </option>
              </select>
            </div>

            <div className="trip-actions">
              <button
                type="button"
                onClick={cancelEdit}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveTrip}
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : action === "replan"
                  ? "Save Re-plan"
                  : "Save Changes"}
              </button>
            </div>
          </div>
        ) : (
          <div className="trip-details-card">
            <div className="trip-details-icon">
              AI
            </div>

            <h1>{trip.destination}</h1>

            <p className="trip-state">
              {trip.state}
            </p>

            <div className="trip-summary">
              <div>
                <strong>Days</strong>
                <span>{trip.days} Days</span>
              </div>

              <div>
                <strong>Budget</strong>
                <span>
                  ₹{Number(trip.budget || 0).toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <strong>Location</strong>
                <span>{trip.locationType}</span>
              </div>
            </div>

            <div className="trip-section">
              <h2>Your Interests</h2>

              <div className="trip-interest-list">
                {trip.interests?.map(
                  (interest, index) => (
                    <span key={index}>
                      {interest}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="trip-section">
              <h2>Travel Type</h2>

              <p>
                {trip.travelType || "Not specified"}
              </p>
            </div>

            <div className="trip-section">
              <h2>Travel Preference</h2>

              <p>
                {trip.travelPreference ||
                  "Not specified"}
              </p>
            </div>

            <div className="trip-section">
              <h2>Trip Information</h2>

              <p>
                Destination:{" "}
                <strong>
                  {trip.destination}
                </strong>
              </p>

              <p>
                State / UT:{" "}
                <strong>
                  {trip.state}
                </strong>
              </p>

              <p>
                Duration:{" "}
                <strong>
                  {trip.days} Days
                </strong>
              </p>

              <p>
                Budget:{" "}
                <strong>
                  ₹{Number(trip.budget || 0).toLocaleString("en-IN")}
                </strong>
              </p>
            </div>

            {trip.itinerary?.length > 0 && (
              <div className="trip-section">
                <h2>
                  AI Generated Itinerary
                </h2>

                {trip.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="itinerary-day"
                  >
                    <h3>{day.title}</h3>

                    <p>
                      Daily Budget: ₹{day.budget}
                    </p>

                    {day.activities?.map(
                      (activity, index) => (
                        <div
                          key={index}
                          className="itinerary-activity"
                        >
                          <strong>
                            {activity.time}
                          </strong>

                          <span>
                            {activity.activity} (
                            {activity.type})
                          </span>
                        </div>
                      )
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="trip-actions">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/trip-details/${id}?action=replan`
                  )
                }
              >
                AI Re-plan
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/trip-details/${id}?action=edit`
                  )
                }
              >
                Edit Trip
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default TripDetails;