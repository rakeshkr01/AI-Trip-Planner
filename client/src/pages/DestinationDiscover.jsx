
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import destinationGuides from "../data/destinationGuides";
import "./DestinationDiscover.css";

const API_BASE_URL = "http://https://ai-trip-planner-backend-2gjp.onrender.com/api";
const HOME_ROUTE = "/";

function normalize(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const guideAliases = [
  { key: "ranchi", names: ["ranchi"] },
  { key: "goa", names: ["goa"] },
  { key: "jaipur", names: ["jaipur"] },
  { key: "manali", names: ["manali"] },
  { key: "andhraPradesh", names: ["andhra pradesh", "amaravati", "visakhapatnam", "vijayawada", "tirupati"] },
  { key: "ArunachalPradesh", names: ["arunachal pradesh", "itanagar", "tawang", "ziro"] },
  { key: "assam", names: ["assam", "guwahati", "kaziranga", "majuli"] },
  { key: "bihar", names: ["bihar", "patna", "bodh gaya", "nalanda", "rajgir"] },
  { key: "Chhattisgarh", names: ["chhattisgarh", "raipur", "jagdalpur", "chitrakote"] },
  { key: "gujarat", names: ["gujarat", "ahmedabad", "statue of unity", "somnath", "kutch"] },
  { key: "haryana", names: ["haryana", "gurugram", "gurgaon", "kurukshetra", "morni hills"] },
  { key: "HimachalPradesh", names: ["himachal pradesh", "shimla", "dharamshala", "kullu", "solang valley", "hadimba"] },
  { key: "Jharkhand", names: ["jharkhand", "deoghar", "netarhat", "betla", "palamu"] },
  { key: "Karnataka", names: ["karnataka", "bengaluru", "bangalore", "mysuru", "mysore", "hampi", "coorg"] },
  { key: "Kerala", names: ["kerala", "kochi", "cochin", "munnar", "alappuzha", "thiruvananthapuram", "kozhikode"] },
  { key: "MadhyaPradesh", names: ["madhya pradesh", "bhopal", "indore", "khajuraho", "sanchi", "kanha"] },
  { key: "Maharashtra", names: ["maharashtra", "mumbai", "pune", "ajanta", "raigad"] },
  { key: "Manipur", names: ["manipur", "imphal", "loktak lake", "kangla fort"] },
  { key: "Meghalaya", names: ["meghalaya", "shillong", "dawki", "cherrapunji", "sohra"] },
  { key: "Mizoram", names: ["mizoram", "aizawl", "reiek", "vantawng"] },
  { key: "Nagaland", names: ["nagaland", "kohima", "dzukou", "kisama"] },
  { key: "Odisha", names: ["odisha", "orissa", "bhubaneswar", "puri", "konark", "chilika"] },
  { key: "Punjab", names: ["punjab", "amritsar", "golden temple", "jalandhar", "ludhiana"] },
  { key: "Rajasthan", names: ["rajasthan", "jodhpur", "udaipur", "jaisalmer", "ranthambore"] },
  { key: "Sikkim", names: ["sikkim", "gangtok", "rumtek", "tsomgo", "yumthang"] },
  { key: "TamilNadu", names: ["tamil nadu", "chennai", "madurai", "thanjavur", "mahabalipuram"] },
  { key: "Telangana", names: ["telangana", "hyderabad", "charminar", "golconda", "ramappa"] },
  { key: "Tripura", names: ["tripura", "agartala", "neermahal", "unakoti"] },
  { key: "UttarPradesh", names: ["uttar pradesh", "lucknow", "agra", "varanasi", "ayodhya", "prayagraj", "fatehpur sikri"] },
  { key: "Uttarakhand", names: ["uttarakhand", "dehradun", "rishikesh", "nainital", "haridwar", "mussoorie"] },
  { key: "WestBengal", names: ["west bengal", "kolkata", "calcutta", "darjeeling", "sundarbans"] },
  { key: "andamanNicobar", names: ["andaman and nicobar islands", "andaman nicobar", "port blair", "swaraj dweep", "havelock island"] },
  { key: "Chandigarh", names: ["chandigarh", "sukhna lake", "rock garden"] },
  { key: "dadraNagarHaveliDamanDiu", names: ["dadra and nagar haveli and daman and diu", "dadra nagar haveli", "daman", "diu", "silvassa", "dudhni lake"] },
  { key: "Delhi", names: ["delhi", "new delhi", "red fort", "qutub minar", "humayun tomb"] },
  { key: "JammuKashmir", names: ["jammu and kashmir", "jammu kashmir", "srinagar", "dal lake", "gulmarg", "pahalgam", "vaishno devi"] },
  { key: "Ladakh", names: ["ladakh", "leh", "pangong tso", "nubra valley", "thiksey"] },
  { key: "Lakshadweep", names: ["lakshadweep", "agatti island", "bangaram island", "kavaratti"] },
  { key: "Puducherry", names: ["puducherry", "pondicherry", "auroville", "white town"] },
];

function getGuide(place) {
  const name = normalize(place?.name);
  const fullName = normalize(place?.fullName);
  const address = normalize(place?.address);
  const searchText = `${name} ${fullName} ${address}`;

  for (const item of guideAliases) {
    if (item.names.some((alias) => name === normalize(alias))) {
      if (destinationGuides[item.key]) {
        return destinationGuides[item.key];
      }
    }
  }

  for (const item of guideAliases) {
    const matched = item.names.some((alias) => {
      const normalizedAlias = normalize(alias);

      return (
        searchText === normalizedAlias ||
        searchText.includes(normalizedAlias)
      );
    });

    if (matched && destinationGuides[item.key]) {
      return destinationGuides[item.key];
    }
  }

  const possibleKeys = [name.replace(/\s+/g, ""), name];

  for (const key of possibleKeys) {
    if (destinationGuides[key]) {
      return destinationGuides[key];
    }
  }

  return null;
}

export default function DestinationDiscover() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function goHome() {
    navigate(HOME_ROUTE, { replace: true });
  }

  async function searchDestination(event) {
    event.preventDefault();

    const searchText = query.trim();

    if (!searchText) {
      setError("Please enter a destination name.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSelectedPlace(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/destinations/search?q=${encodeURIComponent(searchText)}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Destination search failed. Please try again."
        );
      }

      if (!Array.isArray(data.results)) {
        throw new Error("The server returned an invalid response.");
      }

      setResults(data.results);

      if (data.results.length === 0) {
        setError("No matching destination found. Try another search.");
      }
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to the destination service. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  }

  function choosePlace(place) {
    setSelectedPlace(place);
    setError("");
  }

  function planTrip() {
    if (!selectedPlace) return;

    navigate("/trip-planner", {
      state: {
        destination: selectedPlace.name,
        destinationDetails: selectedPlace,
      },
    });
  }

  function openMap() {
    if (!selectedPlace) {
      setError("Please select a destination first.");
      return;
    }

    const latitude = selectedPlace.latitude;
    const longitude = selectedPlace.longitude;

    const lat = Number(latitude);
    const lon = Number(longitude);

    const hasCoordinates =
      latitude !== null &&
      latitude !== undefined &&
      String(latitude).trim() !== "" &&
      longitude !== null &&
      longitude !== undefined &&
      String(longitude).trim() !== "" &&
      Number.isFinite(lat) &&
      Number.isFinite(lon) &&
      lat >= -90 &&
      lat <= 90 &&
      lon >= -180 &&
      lon <= 180;

    let mapUrl;

    if (hasCoordinates) {
      mapUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
    } else {
      const placeName =
        selectedPlace.fullName ||
        selectedPlace.address ||
        selectedPlace.name;

      if (!placeName) {
        setError("Map location is unavailable for this destination.");
        return;
      }

      mapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
        placeName
      )}`;
    }

    setError("");
    window.location.assign(mapUrl);
  }

  const guide = selectedPlace ? getGuide(selectedPlace) : null;

  return (
    <main className="destination-page">
      <button
        type="button"
        className="destination-back-button"
        onClick={goHome}
        aria-label="Go to Home page"
      >
        <span aria-hidden="true">←</span>
        Back to Home
      </button>

      <section className="destination-hero">
        <span className="destination-eyebrow">EXPLORE INDIA</span>

        <h1>Discover Your Next Destination</h1>

        <p>
          Explore a destination's history, culture, famous places,
          local food and travel information.
        </p>

        <form className="destination-search" onSubmit={searchDestination}>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a city, state or tourist place..."
            aria-label="Search destination"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <div className="destination-examples">
          <span>Popular searches:</span>

          {["Ranchi", "Goa", "Jaipur", "Manali"].map((place) => (
            <button
              type="button"
              key={place}
              onClick={() => setQuery(place)}
            >
              {place}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <div className="destination-message" role="alert">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <section className="destination-results">
          <div className="destination-section-heading">
            <div>
              <span className="destination-eyebrow">SEARCH RESULTS</span>
              <h2>Choose Your Destination</h2>
            </div>

            <span>{results.length} results</span>
          </div>

          <div className="destination-result-list">
            {results.map((place, index) => {
              const isSelected =
                selectedPlace &&
                String(selectedPlace.id) === String(place.id);

              return (
                <button
                  type="button"
                  key={place.id || `${place.name}-${index}`}
                  className={`destination-result ${
                    isSelected ? "destination-result-active" : ""
                  }`}
                  onClick={() => choosePlace(place)}
                >
                  <span className="destination-result-pin">
                    <span className="destination-pin-dot" />
                  </span>

                  <span className="destination-result-info">
                    <strong>{place.name || "Unnamed location"}</strong>
                    <span>{place.fullName || "Address unavailable"}</span>
                    <small>{place.category || "Location"}</small>
                  </span>

                  <span className="destination-result-arrow">
                    {isSelected ? "Selected" : "View details"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {selectedPlace && (
        <section className="destination-details">
          <div className="destination-detail-header">
            <div>
              <span className="destination-eyebrow">DESTINATION GUIDE</span>

              <h2>{guide?.title || selectedPlace.name}</h2>

              <p>{selectedPlace.fullName}</p>

              {guide?.tagline && (
                <p className="destination-tagline">{guide.tagline}</p>
              )}
            </div>

            <button
              type="button"
              className="destination-map-button"
              onClick={openMap}
            >
              Open Map
            </button>
          </div>

          <div className="destination-info-grid">
            <article className="destination-info-card">
              <span className="destination-info-label">Location type</span>
              <strong>{selectedPlace.category || "Not available"}</strong>
            </article>

            <article className="destination-info-card">
              <span className="destination-info-label">Latitude</span>
              <strong>{selectedPlace.latitude ?? "Not available"}</strong>
            </article>

            <article className="destination-info-card">
              <span className="destination-info-label">Longitude</span>
              <strong>{selectedPlace.longitude ?? "Not available"}</strong>
            </article>

            <article className="destination-info-card">
              <span className="destination-info-label">Address</span>
              <strong>
                {selectedPlace.address ||
                  selectedPlace.fullName ||
                  "Address not available"}
              </strong>
            </article>
          </div>

          {guide ? (
            <>
              <article className="destination-guide-card">
                <span className="destination-card-kicker">INTRODUCTION</span>
                <h3>About This Destination</h3>
                <p>{guide.overview}</p>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">THE PAST</span>
                <h3>History and Heritage</h3>
                <p>{guide.history}</p>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">LOCAL LIFE</span>
                <h3>Culture and Traditions</h3>
                <p>{guide.culture}</p>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">PLACES TO EXPLORE</span>
                <h3>Famous Attractions</h3>

                <div className="destination-attraction-list">
                  {guide.attractions.map((attraction) => (
                    <article
                      className="destination-attraction"
                      key={attraction.name}
                    >
                      <h4>{attraction.name}</h4>
                      <p>{attraction.description}</p>
                    </article>
                  ))}
                </div>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">TASTE THE REGION</span>
                <h3>Local Food</h3>

                <div className="destination-food-list">
                  {guide.food.map((food) => (
                    <article
                      className="destination-food-item"
                      key={food.name}
                    >
                      <h4>{food.name}</h4>
                      <p>{food.description}</p>
                    </article>
                  ))}
                </div>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">WHEN TO GO</span>
                <h3>Best Time to Visit</h3>
                <p>{guide.bestSeason}</p>
              </article>

              <article className="destination-guide-card">
                <span className="destination-card-kicker">GETTING THERE</span>
                <h3>Travel Information</h3>
                <p>{guide.travel}</p>
              </article>
            </>
          ) : (
            <article className="destination-guide-card">
              <span className="destination-card-kicker">MORE TO DISCOVER</span>
              <h3>Destination Guide</h3>

              <p>
                Location details are available, but a detailed guide has
                not been added for this place yet. Search for a state or
                one of its supported destinations.
              </p>

              <p className="destination-data-note">
                Detailed guide information is maintained separately from
                location search results.
              </p>
            </article>
          )}

          <div className="destination-plan-panel">
            <div>
              <span className="destination-card-kicker">
                YOUR JOURNEY STARTS HERE
              </span>

              <h3>Ready to explore?</h3>

              <p>
                Continue to the AI Trip Planner with this destination
                selected.
              </p>
            </div>

            <button type="button" onClick={planTrip}>
              Plan This Trip
            </button>
          </div>
        </section>
      )}

      <p className="destination-attribution">
        Location results use OpenStreetMap data. Destination guide content
        is maintained separately from the location search.
      </p>
    </main>
  );
}
