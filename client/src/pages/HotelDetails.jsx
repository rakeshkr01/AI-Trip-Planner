
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";
import "./HotelDetails.css";

function HotelDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const hotel = location.state?.hotel;

    if (!hotel) {
        return (
            <>
                <Navbar />

                <section className="hotel-details-page">
                    <div className="hotel-details-empty">
                        <h2>Hotel details not available</h2>
                        <p>Please select a hotel from the Explore page.</p>

                        <button
                            className="hotel-empty-btn"
                            onClick={() => navigate("/explore")}
                        >
                            Back to Explore
                        </button>
                    </div>
                </section>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <section className="hotel-details-page">
                <div className="hotel-details-container">

                    <button
                        className="hotel-back-btn"
                        onClick={() => navigate(-1)}
                    >
                        Back to Explore
                    </button>

                    <div className="hotel-details-header">
                        <div className="hotel-header-content">
                            <p className="hotel-details-label">
                                HOTEL NAME
                            </p>

                            <h1 className="hotel-details-title">
                                {hotel.property_name || "Hotel Name"}
                            </h1>

                            <p className="hotel-details-location">
                                {hotel.city || "N/A"}
                                {hotel.state ? `, ${hotel.state}` : ""}
                            </p>
                        </div>

                        <div className="hotel-rating-box">
                            <strong>
                                {hotel.site_review_rating > 0
                                    ? hotel.site_review_rating
                                    : "N/A"}
                            </strong>

                            {hotel.site_review_count > 0 && (
                                <span>
                                    {hotel.site_review_count} reviews
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="hotel-booking-action">
                        <div>
                            <h2>Reserve Your Stay</h2>
                            <p>
                                Select your dates and complete the booking
                                details to reserve this hotel.
                            </p>
                        </div>

                        <button
                            className="hotel-book-btn"
                            onClick={() =>
                                navigate("/hotel-booking", {
                                    state: { hotel }
                                })
                            }
                        >
                            Book Hotel
                        </button>
                    </div>

                    <div className="hotel-details-grid">

                        <div className="hotel-details-card">
                            <h2>Basic Information</h2>

                            <div className="hotel-detail-row">
                                <strong>Property Type</strong>
                                <span>
                                    {hotel.property_type || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Category</strong>
                                <span>
                                    {hotel.hotel_category || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Star Rating</strong>
                                <span>
                                    {hotel.hotel_star_rating > 0
                                        ? `${hotel.hotel_star_rating} Star`
                                        : "Not available"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Room Type</strong>
                                <span>
                                    {hotel.room_type || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Room Count</strong>
                                <span>
                                    {hotel.room_count || "Not available"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Room Area</strong>
                                <span>
                                    {hotel.room_area || "N/A"}
                                </span>
                            </div>
                        </div>

                        <div className="hotel-details-card">
                            <h2>Location</h2>

                            <div className="hotel-detail-row">
                                <strong>City</strong>
                                <span>
                                    {hotel.city || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>State</strong>
                                <span>
                                    {hotel.state || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Area</strong>
                                <span>
                                    {hotel.area || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Locality</strong>
                                <span>
                                    {hotel.locality || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Latitude</strong>
                                <span>
                                    {hotel.latitude || "N/A"}
                                </span>
                            </div>

                            <div className="hotel-detail-row">
                                <strong>Longitude</strong>
                                <span>
                                    {hotel.longitude || "N/A"}
                                </span>
                            </div>
                        </div>

                    </div>

                    <div className="hotel-details-card">
                        <h2>Address</h2>

                        <p className="hotel-details-text">
                            {hotel.address || "Address not available"}
                        </p>
                    </div>

                    <div className="hotel-details-card">
                        <h2>Hotel Facilities</h2>

                        <p className="hotel-details-text">
                            {hotel.hotel_facilities ||
                                "Facilities information not available"}
                        </p>
                    </div>

                    <div className="hotel-details-card">
                        <h2>Room Facilities</h2>

                        <p className="hotel-details-text">
                            {hotel.room_facilities ||
                                "Room facilities information not available"}
                        </p>
                    </div>

                    <div className="hotel-details-card">
                        <h2>Nearby Points of Interest</h2>

                        <p className="hotel-details-text">
                            {hotel.point_of_interest ||
                                "Nearby information not available"}
                        </p>
                    </div>

                    <div className="hotel-details-card">
                        <h2>Hotel Description</h2>

                        <p className="hotel-details-text">
                            {hotel.hotel_description ||
                                "Description not available"}
                        </p>
                    </div>

                </div>
            </section>
        </>
    );
}

export default HotelDetails
