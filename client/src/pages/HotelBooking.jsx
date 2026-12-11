
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";
import "./HotelBooking.css";

function HotelBooking() {
    const location = useLocation();
    const navigate = useNavigate();

    const hotel = location.state?.hotel;

    const [formData, setFormData] = useState({
        checkIn: "",
        checkOut: "",
        guests: 1,
        rooms: 1,
        guestName: "",
        phone: "",
        email: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        navigate("/booking-confirmation", {
            state: {
                hotel,
                booking: formData
            }
        });
    };

    if (!hotel) {
        return (
            <>
                <Navbar />

                <section className="hotel-booking-page">
                    <div className="hotel-booking-empty">
                        <h2>Hotel booking is not available</h2>
                        <p>
                            Please select a hotel from the Explore page
                            before starting a booking.
                        </p>

                        <button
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

            <section className="hotel-booking-page">
                <div className="hotel-booking-container">

                    <button
                        className="hotel-booking-back"
                        onClick={() => navigate(-1)}
                    >
                        Back to Hotel
                    </button>

                    <div className="hotel-booking-layout">

                        <div className="hotel-booking-form-card">

                            <div className="hotel-booking-heading">
                                <p>HOTEL BOOKING</p>

                                <h1>Reserve Your Stay</h1>

                                <span>
                                    Enter your stay and guest details
                                    to continue with the booking.
                                </span>
                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="booking-section">
                                    <h2>Stay Details</h2>

                                    <div className="booking-form-grid">

                                        <div className="booking-field">
                                            <label htmlFor="checkIn">
                                                Check-in
                                            </label>

                                            <input
                                                id="checkIn"
                                                type="date"
                                                name="checkIn"
                                                value={formData.checkIn}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label htmlFor="checkOut">
                                                Check-out
                                            </label>

                                            <input
                                                id="checkOut"
                                                type="date"
                                                name="checkOut"
                                                value={formData.checkOut}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label htmlFor="guests">
                                                Guests
                                            </label>

                                            <input
                                                id="guests"
                                                type="number"
                                                name="guests"
                                                min="1"
                                                max="20"
                                                value={formData.guests}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label htmlFor="rooms">
                                                Rooms
                                            </label>

                                            <input
                                                id="rooms"
                                                type="number"
                                                name="rooms"
                                                min="1"
                                                max="10"
                                                value={formData.rooms}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                    </div>
                                </div>

                                <div className="booking-section">
                                    <h2>Guest Information</h2>

                                    <div className="booking-form-grid">

                                        <div className="booking-field booking-field-full">
                                            <label htmlFor="guestName">
                                                Guest Name
                                            </label>

                                            <input
                                                id="guestName"
                                                type="text"
                                                name="guestName"
                                                placeholder="Enter guest name"
                                                value={formData.guestName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label htmlFor="phone">
                                                Phone Number
                                            </label>

                                            <input
                                                id="phone"
                                                type="tel"
                                                name="phone"
                                                placeholder="Enter phone number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                pattern="[0-9]{10}"
                                                maxLength="10"
                                                required
                                            />
                                        </div>

                                        <div className="booking-field">
                                            <label htmlFor="email">
                                                Email Address
                                            </label>

                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                placeholder="Enter email address"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="confirm-booking-btn"
                                >
                                    Continue to Confirmation
                                </button>

                            </form>
                        </div>

                        <aside className="hotel-booking-summary">

                            <div className="booking-summary-header">
                                <p>SELECTED HOTEL</p>

                                <h2>
                                    {hotel.property_name || "Hotel Name"}
                                </h2>

                                <span>
                                    {hotel.city || "N/A"}
                                    {hotel.state
                                        ? `, ${hotel.state}`
                                        : ""}
                                </span>
                            </div>

                            <div className="booking-summary-details">

                                <div className="booking-summary-row">
                                    <span>Property Type</span>
                                    <strong>
                                        {hotel.property_type || "N/A"}
                                    </strong>
                                </div>

                                <div className="booking-summary-row">
                                    <span>Category</span>
                                    <strong>
                                        {hotel.hotel_category || "N/A"}
                                    </strong>
                                </div>

                                <div className="booking-summary-row">
                                    <span>Room Type</span>
                                    <strong>
                                        {hotel.room_type || "N/A"}
                                    </strong>
                                </div>

                                <div className="booking-summary-row">
                                    <span>Star Rating</span>
                                    <strong>
                                        {hotel.hotel_star_rating > 0
                                            ? `${hotel.hotel_star_rating} Star`
                                            : "N/A"}
                                    </strong>
                                </div>

                                <div className="booking-summary-row">
                                    <span>Reviews</span>
                                    <strong>
                                        {hotel.site_review_rating > 0
                                            ? hotel.site_review_rating
                                            : "N/A"}
                                    </strong>
                                </div>

                            </div>

                            <div className="booking-summary-address">
                                <span>Address</span>

                                <p>
                                    {hotel.address ||
                                        "Address not available"}
                                </p>
                            </div>

                        </aside>

                    </div>
                </div>
            </section>
        </>
    );
}

export default HotelBooking;

