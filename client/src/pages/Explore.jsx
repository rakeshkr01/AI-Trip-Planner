import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

function Explore() {
    const navigate = useNavigate();

    const states = [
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
        "Andaman and Nicobar Islands",
        "Chandigarh",
        "Dadra and Nagar Haveli and Daman and Diu",
        "Delhi",
        "Jammu and Kashmir",
        "Ladakh",
        "Lakshadweep",
        "Puducherry"
    ];

    const destinations = {
        "Andhra Pradesh": [
            ["Visakhapatnam", "Beaches, hills and beautiful coastal views."],
            ["Tirupati", "Famous temples and spiritual attractions."],
            ["Araku Valley", "Nature, waterfalls and coffee plantations."]
        ],
        "Arunachal Pradesh": [
            ["Tawang", "Mountains, monasteries and peaceful landscapes."],
            ["Ziro Valley", "Beautiful valleys and tribal culture."],
            ["Bomdila", "Hills, monasteries and scenic views."]
        ],
        "Assam": [
            ["Guwahati", "Temples, river views and city attractions."],
            ["Kaziranga", "Wildlife, forests and famous one-horned rhinos."],
            ["Majuli", "Island life, culture and natural beauty."]
        ],
        "Bihar": [
            ["Patna", "History, culture and important landmarks."],
            ["Bodh Gaya", "Peaceful Buddhist sites and spiritual attractions."],
            ["Rajgir", "Hills, ancient sites and natural beauty."]
        ],
        "Chhattisgarh": [
            ["Raipur", "Modern city with cultural attractions."],
            ["Jagdalpur", "Waterfalls, forests and tribal culture."],
            ["Chitrakote", "Beautiful waterfalls and natural landscapes."]
        ],
        "Goa": [
            ["North Goa", "Beaches, nightlife and water activities."],
            ["South Goa", "Peaceful beaches and relaxing resorts."],
            ["Panaji", "Portuguese architecture and riverside views."]
        ],
        "Gujarat": [
            ["Ahmedabad", "Heritage, food and cultural attractions."],
            ["Rann of Kutch", "White desert and amazing cultural festivals."],
            ["Gir", "Wildlife and famous Asiatic lions."]
        ],
        "Haryana": [
            ["Gurugram", "Modern city, shopping and entertainment."],
            ["Kurukshetra", "Historical and spiritual attractions."],
            ["Panchkula", "Gardens, temples and peaceful surroundings."]
        ],
        "Himachal Pradesh": [
            ["Manali", "Mountains, snow, nature and adventure."],
            ["Shimla", "Hill station, shopping and scenic views."],
            ["Dharamshala", "Mountains, monasteries and peaceful landscapes."]
        ],
        "Jharkhand": [
            ["Ranchi", "Waterfalls, greenery and beautiful surroundings."],
            ["Jamshedpur", "Parks, lakes and modern city attractions."],
            ["Deoghar", "Temples and spiritual attractions."]
        ],
        "Karnataka": [
            ["Bengaluru", "Technology, parks and modern attractions."],
            ["Mysore", "Palaces, culture and royal heritage."],
            ["Coorg", "Hills, coffee plantations and nature."]
        ],
        "Kerala": [
            ["Munnar", "Tea gardens, hills and greenery."],
            ["Alleppey", "Backwaters and houseboat experiences."],
            ["Kochi", "Beaches, culture and historic attractions."]
        ],
        "Madhya Pradesh": [
            ["Bhopal", "Lakes, museums and cultural attractions."],
            ["Khajuraho", "Historic temples and beautiful architecture."],
            ["Ujjain", "Famous temples and spiritual attractions."]
        ],
        "Maharashtra": [
            ["Mumbai", "Beaches, nightlife and famous landmarks."],
            ["Pune", "History, education and modern attractions."],
            ["Mahabaleshwar", "Hills, viewpoints and pleasant weather."]
        ],
        "Manipur": [
            ["Imphal", "Culture, history and beautiful landscapes."],
            ["Loktak Lake", "Floating islands and scenic lake views."],
            ["Ukhrul", "Hills, forests and peaceful nature."]
        ],
        "Meghalaya": [
            ["Shillong", "Waterfalls, hills and beautiful landscapes."],
            ["Cherrapunji", "Waterfalls, caves and lush greenery."],
            ["Dawki", "Crystal-clear river and scenic views."]
        ],
        "Mizoram": [
            ["Aizawl", "Hills, culture and beautiful city views."],
            ["Lunglei", "Mountain landscapes and peaceful surroundings."],
            ["Champhai", "Valleys, hills and natural beauty."]
        ],
        "Nagaland": [
            ["Kohima", "Hills, culture and historical attractions."],
            ["Dimapur", "Historical sites and natural attractions."],
            ["Mon", "Tribal culture and beautiful landscapes."]
        ],
        "Odisha": [
            ["Bhubaneswar", "Temples, history and culture."],
            ["Puri", "Beach, temples and coastal attractions."],
            ["Konark", "Famous Sun Temple and heritage sites."]
        ],
        "Punjab": [
            ["Amritsar", "Golden Temple, food and rich history."],
            ["Ludhiana", "Shopping, food and city attractions."],
            ["Patiala", "Palaces, culture and royal heritage."]
        ],
        "Rajasthan": [
            ["Jaipur", "Royal palaces, forts and rich culture."],
            ["Udaipur", "Lakes, palaces and romantic landscapes."],
            ["Jaisalmer", "Desert, forts and camel safari."]
        ],
        "Sikkim": [
            ["Gangtok", "Mountains, monasteries and beautiful views."],
            ["Pelling", "Mountain views and peaceful nature."],
            ["Lachung", "Snow, mountains and scenic landscapes."]
        ],
        "Tamil Nadu": [
            ["Chennai", "Beaches, temples and cultural attractions."],
            ["Ooty", "Hills, tea gardens and pleasant weather."],
            ["Madurai", "Historic temples and rich Tamil culture."]
        ],
        "Telangana": [
            ["Hyderabad", "Heritage, food and modern attractions."],
            ["Warangal", "Forts, temples and historical sites."],
            ["Nizamabad", "Nature, temples and peaceful surroundings."]
        ],
        "Tripura": [
            ["Agartala", "Palaces, temples and cultural attractions."],
            ["Unakoti", "Ancient rock carvings and heritage sites."],
            ["Neermahal", "Beautiful palace surrounded by water."]
        ],
        "Uttar Pradesh": [
            ["Agra", "Taj Mahal, forts and Mughal heritage."],
            ["Varanasi", "Ghats, temples and spiritual experiences."],
            ["Lucknow", "Heritage, food and historical attractions."]
        ],
        "Uttarakhand": [
            ["Rishikesh", "Yoga, river activities and adventure."],
            ["Nainital", "Lakes, hills and beautiful views."],
            ["Mussoorie", "Hill station, nature and scenic viewpoints."]
        ],
        "West Bengal": [
            ["Kolkata", "Culture, food and historical attractions."],
            ["Darjeeling", "Tea gardens, mountains and sunrise views."],
            ["Sundarbans", "Mangrove forests and wildlife."]
        ],
        "Andaman and Nicobar Islands": [
            ["Port Blair", "Beaches, history and island experiences."],
            ["Havelock Island", "Beautiful beaches and water activities."],
            ["Neil Island", "Peaceful beaches and coral reefs."]
        ],
        "Chandigarh": [
            ["Chandigarh", "Beautiful gardens, architecture and city attractions."],
            ["Sukhna Lake", "Peaceful lake and outdoor activities."],
            ["Rock Garden", "Unique art and creative landscapes."]
        ],
        "Dadra and Nagar Haveli and Daman and Diu": [
            ["Daman", "Beaches, forts and coastal attractions."],
            ["Diu", "Beaches, forts and peaceful island atmosphere."],
            ["Silvassa", "Gardens, forests and nature."]
        ],
        "Delhi": [
            ["New Delhi", "Monuments, museums and historical attractions."],
            ["Old Delhi", "Historic streets, food and heritage."],
            ["India Gate", "Famous landmark and evening sightseeing."]
        ],
        "Jammu and Kashmir": [
            ["Srinagar", "Lakes, gardens and beautiful valleys."],
            ["Gulmarg", "Snow, mountains and adventure activities."],
            ["Pahalgam", "Valleys, rivers and peaceful landscapes."]
        ],
        "Ladakh": [
            ["Leh", "Mountains, monasteries and adventure."],
            ["Nubra Valley", "Desert landscapes and mountain views."],
            ["Pangong Lake", "Beautiful high-altitude lake."]
        ],
        "Lakshadweep": [
            ["Kavaratti", "Beaches, lagoons and water activities."],
            ["Agatti", "Coral reefs and beautiful beaches."],
            ["Bangaram", "Peaceful island and clear blue waters."]
        ],
        "Puducherry": [
            ["Puducherry", "Beaches, French architecture and cafes."],
            ["Auroville", "Peaceful surroundings and unique community."],
            ["Paradise Beach", "Relaxing beach and coastal views."]
        ]
    };

    const bestTimes = {
        "Andhra Pradesh": "October - March",
        "Arunachal Pradesh": "October - April",
        "Assam": "October - April",
        "Bihar": "October - March",
        "Chhattisgarh": "October - March",
        "Goa": "November - February",
        "Gujarat": "October - February",
        "Haryana": "October - March",
        "Himachal Pradesh": "March - June, October - December",
        "Jharkhand": "October - March",
        "Karnataka": "October - February",
        "Kerala": "September - March",
        "Madhya Pradesh": "October - March",
        "Maharashtra": "October - February",
        "Manipur": "October - April",
        "Meghalaya": "October - April",
        "Mizoram": "October - March",
        "Nagaland": "October - May",
        "Odisha": "October - March",
        "Punjab": "October - March",
        "Rajasthan": "October - March",
        "Sikkim": "March - May, October - December",
        "Tamil Nadu": "October - March",
        "Telangana": "October - February",
        "Tripura": "October - March",
        "Uttar Pradesh": "October - March",
        "Uttarakhand": "March - June, September - November",
        "West Bengal": "October - March",
        "Andaman and Nicobar Islands": "October - May",
        "Chandigarh": "October - March",
        "Dadra and Nagar Haveli and Daman and Diu": "October - March",
        "Delhi": "October - March",
        "Jammu and Kashmir": "March - October",
        "Ladakh": "May - September",
        "Lakshadweep": "October - March",
        "Puducherry": "October - March"
    };

    const [selectedState, setSelectedState] = useState("Goa");
    const [datasetHotels, setDatasetHotels] = useState([]);
    const [filteredHotels, setFilteredHotels] = useState([]);





    useEffect(() => {
        const fetchDatasetHotels = async () => {
            try {
                const response = await fetch(
                    `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/dataset-hotels/search?state=${encodeURIComponent(
                        selectedState
                    )}`
                );

                const data = await response.json();

                if (data.success) {
                    setDatasetHotels(data.hotels || []);
                    setFilteredHotels(data.hotels || []);
                } else {
                    setDatasetHotels([]);
                    setFilteredHotels([]);
                }
            } catch (error) {
                console.error("Dataset Hotel Fetch Error:", error);
                setDatasetHotels([]);
                setFilteredHotels([]);
            }
        };

        fetchDatasetHotels();
    }, [selectedState]);

    const selectedDestinations = destinations[selectedState] || [];

    return (
        <>
            <Navbar />

            <section className="explore-page">
                <div className="explore-heading">
                    <p>EXPLORE INDIA</p>

                    <h1>
                        Discover Amazing <span>Destinations</span>
                    </h1>

                    <p>
                        Explore states, union territories and beautiful destinations across India.
                    </p>
                </div>

                <div className="state-tabs">
                    {states.map((state) => (
                        <button
                            key={state}
                            className={selectedState === state ? "active-state" : ""}
                            onClick={() => setSelectedState(state)}
                        >
                            {state}
                        </button>
                    ))}
                </div>

                <div className="selected-state-heading">
                    <p>CURRENTLY EXPLORING</p>
                    <h2>{selectedState}</h2>
                </div>

                <div className="explore-grid">
                    {selectedDestinations.map((destination, index) => (
                        <div className="explore-card" key={index}>
                            <h2>{destination[0]}</h2>

                            <p>{destination[1]}</p>

                            <div className="explore-info">
                                <strong>State / UT</strong>
                                <span>{selectedState}</span>
                            </div>

                            <div className="explore-info">
                                <strong>Best Time</strong>
                                <span>{bestTimes[selectedState]}</span>
                            </div>

                            <div className="explore-info">
                                <strong>Travel</strong>
                                <span>Plan your personalized trip</span>
                            </div>

                            <button onClick={() => navigate("/trip-planner")}>
                                Plan This Trip →
                            </button>
                        </div>
                    ))}
                </div>

                {filteredHotels.length > 0 && (
                    <div className="dataset-hotels-section">
                        <div className="dataset-hotels-header">
                            <p>HOTEL DATASET</p>
                            <h2>Hotels in {selectedState}</h2>
                            <span>
                                {filteredHotels.length} hotels found in the project dataset
                            </span>
                        </div>

                        <div className="dataset-hotels-grid">
                            {filteredHotels.map((hotel) => (
                                <div
                                    className="dataset-hotel-card"
                                    key={hotel.property_id}
                                >
                                    <div className="dataset-hotel-info">
                                        <h3>{hotel.property_name}</h3>

                                        <p className="dataset-hotel-location">
                                            {hotel.city}
                                            {hotel.state ? `, ${hotel.state}` : ""}
                                        </p>

                                        <div className="dataset-hotel-meta">
                                            <span>
                                                {hotel.property_type || "Hotel"}
                                            </span>

                                            {hotel.hotel_star_rating > 0 && (
                                                <span>
                                                    {hotel.hotel_star_rating} Star
                                                </span>
                                            )}

                                            {hotel.site_review_rating > 0 && (
                                                <span>
                                                    Rating {hotel.site_review_rating}
                                                </span>
                                            )}
                                        </div>

                                        {hotel.site_review_count > 0 && (
                                            <p className="dataset-hotel-reviews">
                                                {hotel.site_review_count} reviews
                                            </p>
                                        )}

                                        <p className="dataset-hotel-address">
                                            {hotel.address || "Address not available"}
                                        </p>

                                        {hotel.point_of_interest && (
                                            <p className="dataset-hotel-poi">
                                                Nearby: {hotel.point_of_interest}
                                            </p>

                                        )}
                                        <button
                                            className="dataset-hotel-details-btn"
                                            onClick={() =>
                                                navigate(`/hotel-details/${hotel.property_id}`, {
                                                    state: { hotel }
                                                })
                                            }
                                        >
                                            View Details
                                        </button>


                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {datasetHotels.length === 0 && (
                    <div className="dataset-hotels-empty">
                        <h3> Engoy The Trip </h3>
                        <p>
                            Explore The India.
                        </p>
                    </div>
                )}
            </section>
        </>
    );
}

export default Explore;