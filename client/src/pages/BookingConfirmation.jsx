
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";
import "./BookingConfirmation.css";

function BookingConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();

    const hotel = location.state?.hotel;
    const booking = location.state?.booking;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleConfirmReservation = async () => {
        try {
            setLoading(true);
            setError("");

            const storedUser = localStorage.getItem("user");

            if (!storedUser) {
                setError("User session not found. Please login again.");
                setLoading(false);
                return;
            }

            let user;

            try {
                user = JSON.parse(storedUser);
            } catch {
                setError("Invalid user session. Please login again.");
                setLoading(false);
                return;
            }

            const userId = user?._id || user?.id;

            if (!userId) {
                setError("User information is incomplete. Please login again.");
                setLoading(false);
                return;
            }

            const response = await fetch(
                "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId,
                        destination:
                            hotel.city ||
                            hotel.state ||
                            "Hotel",
                        category: "Hotel",
                        amount: 0,
                        totalBudget: 0,
                        days: 1,
                        bookingDate: booking.checkIn,
                        bookingTime: new Date().toLocaleTimeString(
                            "en-IN",
                            {
                                hour: "2-digit",
                                minute: "2-digit"
                            }
                        ),
                        status: "Confirmed",
                        hotelId: hotel.property_id || "",
                        hotelName: hotel.property_name || "",
                        hotelCity: hotel.city || "",
                        hotelState: hotel.state || "",
                        roomType: hotel.room_type || "",
                        checkIn: booking.checkIn,
                        checkOut: booking.checkOut,
                        guests: Number(booking.guests),
                        rooms: Number(booking.rooms),
                        guestName: booking.guestName,
                        phone: booking.phone,
                        email: booking.email
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                        "Failed to confirm reservation"
                );
            }

            navigate("/my-trips", {
                state: {
                    hotel,
                    booking,
                    savedBooking: data.booking
                }
            });
        } catch (err) {
            console.error("Hotel Booking Error:", err);

            setError(
                err.message ||
                    "Something went wrong while confirming your reservation."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!hotel || !booking) {
        return (
            <>
                <Navbar />

                <section className="booking-confirmation-page">
                    <div className="booking-confirmation-empty">
                        <h2>Booking details not available</h2>

                        <p>
                            Please start the booking process again from the
                            hotel details page.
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

            <section className="booking-confirmation-page">
                <div className="booking-confirmation-container">
                    <div className="confirmation-header">
                        <p className="confirmation-label">
                            BOOKING REVIEW
                        </p>

                        <h1>Review Your Booking</h1>

                        <p>
                            Check your booking details before confirming
                            your hotel reservation.
                        </p>
                    </div>

                    <div className="confirmation-grid">
                        <div className="confirmation-main-card">
                            <div className="confirmation-hotel">
                                <div>
                                    <p className="confirmation-small-label">
                                        SELECTED HOTEL
                                    </p>

                                    <h2>
                                        {hotel.property_name ||
                                            "Hotel Name"}
                                    </h2>

                                    <span>
                                        {hotel.city || "N/A"}
                                        {hotel.state
                                            ? `, ${hotel.state}`
                                            : ""}
                                    </span>
                                </div>

                                <div className="confirmation-rating">
                                    {hotel.site_review_rating > 0
                                        ? hotel.site_review_rating
                                        : "N/A"}
                                </div>
                            </div>

                            <div className="confirmation-section">
                                <h3>Stay Details</h3>

                                <div className="confirmation-details-grid">
                                    <div className="confirmation-detail">
                                        <span>Check-in</span>

                                        <strong>
                                            {booking.checkIn}
                                        </strong>
                                    </div>

                                    <div className="confirmation-detail">
                                        <span>Check-out</span>

                                        <strong>
                                            {booking.checkOut}
                                        </strong>
                                    </div>

                                    <div className="confirmation-detail">
                                        <span>Guests</span>

                                        <strong>
                                            {booking.guests}
                                        </strong>
                                    </div>

                                    <div className="confirmation-detail">
                                        <span>Rooms</span>

                                        <strong>
                                            {booking.rooms}
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="confirmation-section">
                                <h3>Guest Information</h3>

                                <div className="guest-information">
                                    <div>
                                        <span>Guest Name</span>

                                        <strong>
                                            {booking.guestName}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Phone Number</span>

                                        <strong>
                                            {booking.phone}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Email Address</span>

                                        <strong>
                                            {booking.email}
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="confirmation-section">
                                <h3>Hotel Information</h3>

                                <div className="hotel-information-list">
                                    <div>
                                        <span>Property Type</span>

                                        <strong>
                                            {hotel.property_type ||
                                                "N/A"}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Room Type</span>

                                        <strong>
                                            {hotel.room_type ||
                                                "N/A"}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Category</span>

                                        <strong>
                                            {hotel.hotel_category ||
                                                "N/A"}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Address</span>

                                        <strong>
                                            {hotel.address || "N/A"}
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <aside className="confirmation-summary">
                            <h3>Booking Summary</h3>

                            <div className="summary-hotel-name">
                                {hotel.property_name ||
                                    "Hotel Name"}
                            </div>

                            <div className="summary-location">
                                {hotel.city || "N/A"}
                                {hotel.state
                                    ? `, ${hotel.state}`
                                    : ""}
                            </div>

                            <div className="summary-line">
                                <span>Check-in</span>

                                <strong>
                                    {booking.checkIn}
                                </strong>
                            </div>

                            <div className="summary-line">
                                <span>Check-out</span>

                                <strong>
                                    {booking.checkOut}
                                </strong>
                            </div>

                            <div className="summary-line">
                                <span>Guests</span>

                                <strong>
                                    {booking.guests}
                                </strong>
                            </div>

                            <div className="summary-line">
                                <span>Rooms</span>

                                <strong>
                                    {booking.rooms}
                                </strong>
                            </div>

                            <div className="summary-total">
                                <span>Booking Status</span>

                                <strong>
                                    {loading
                                        ? "Processing..."
                                        : "Ready to Confirm"}
                                </strong>
                            </div>

                            {error && (
                                <div className="booking-error">
                                    {error}
                                </div>
                            )}

                            <button
                                className="confirm-reservation-btn"
                                onClick={handleConfirmReservation}
                                disabled={loading}
                            >
                                {loading
                                    ? "Confirming Reservation..."
                                    : "Confirm Reservation"}
                            </button>

                            <button
                                className="edit-booking-btn"
                                onClick={() => navigate(-1)}
                                disabled={loading}
                            >
                                Edit Booking
                            </button>
                        </aside>
                    </div>
                </div>
            </section>
        </>
    );
}

export default BookingConfirmation;

