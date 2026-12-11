import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AdminPanel() {
  const navigate = useNavigate();

  
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalBookings: 0,
    confirmedBookings: 0,
    cancelledBookings: 0,
  });

  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  
  
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showBookingDetails, setShowBookingDetails] = useState(false);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState("All");

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingMessageType, setBookingMessageType] = useState("");

  const [bookingForm, setBookingForm] = useState({
    userId: "",
    destination: "",
    category: "Hotel",
    amount: "",
    totalBudget: "",
    days: "",
    bookingDate: "",
    bookingTime: "",
    status: "Confirmed",
  });

  // =========================================================
  // HOTEL STATES
  // =========================================================
  const [hotels, setHotels] = useState([]);
  const [hotelLoading, setHotelLoading] = useState(false);
  const [hotelMessage, setHotelMessage] = useState("");
  const [hotelMessageType, setHotelMessageType] = useState("");

  const [showHotelForm, setShowHotelForm] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);

  const [hotelForm, setHotelForm] = useState({
    name: "",
    location: "",
    state: "",
    pricePerNight: "",
    description: "",
    image: "",
    rating: "",
    status: "Active",
  });

  // =========================================================
  // GENERAL STATES
  // =========================================================
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // LOAD DASHBOARD
  // =========================================================
  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("adminToken");

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/admin/dashboard",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");

        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load admin dashboard."
        );
      }

      setStats({
        totalUsers: Number(data.stats?.totalUsers) || 0,
        totalAdmins: Number(data.stats?.totalAdmins) || 0,
        totalBookings: Number(data.stats?.totalBookings) || 0,
        confirmedBookings:
          Number(data.stats?.confirmedBookings) || 0,
        cancelledBookings:
          Number(data.stats?.cancelledBookings) || 0,
      });

      setUsers(Array.isArray(data.users) ? data.users : []);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (err) {
      console.error("Admin Dashboard Error:", err);

      setError(
        err.message || "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // LOAD HOTELS
  // =========================================================
  const loadHotels = async () => {
    try {
      setHotelLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load hotels."
        );
      }

      setHotels(
        Array.isArray(data.hotels) ? data.hotels : []
      );
    } catch (error) {
      console.error("Load Hotels Error:", error);

      setHotelMessage(
        error.message || "Failed to load hotels."
      );

      setHotelMessageType("error");
    } finally {
      setHotelLoading(false);
    }
  };

  // =========================================================
  // LOAD BOOKINGS
  // =========================================================
  const loadBookings = async () => {
    try {
      setBookingLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load bookings."
        );
      }

      setBookings(
        Array.isArray(data.bookings)
          ? data.bookings
          : []
      );
    } catch (error) {
      console.error("Load Bookings Error:", error);

      setBookingMessage(
        error.message || "Failed to load bookings."
      );

      setBookingMessageType("error");
    } finally {
      setBookingLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================
  useEffect(() => {
    loadDashboard();
    loadHotels();
    loadBookings();
  }, []);

  // =========================================================
  // LOGOUT
  // =========================================================
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");

    window.location.href = "/admin/login";
  };

  // =========================================================
  // HOME
  // =========================================================
  const handleHome = () => {
    navigate("/");
  };

  // =========================================================
  // BOOKING DATE FORMAT
  // =========================================================
  const formatBookingDate = (booking) => {
    const dateValue =
      booking.bookingDate ||
      booking.date ||
      booking.createdAt;

    if (!dateValue) {
      return "-";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "-";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================================================
  // BOOKING TIME FORMAT
  // =========================================================
  const formatBookingTime = (booking) => {
    if (booking.bookingTime) {
      return booking.bookingTime;
    }

    const dateValue =
      booking.bookingDate ||
      booking.date ||
      booking.createdAt;

    if (!dateValue) {
      return "-";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "-";
    }

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =========================================================
  // VIEW BOOKING
  // =========================================================
  const handleViewBooking = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetails(true);
  };

  // =========================================================
  // CLOSE BOOKING DETAILS
  // =========================================================
  const closeBookingDetails = () => {
    setSelectedBooking(null);
    setShowBookingDetails(false);
  };

  // =========================================================
  // BOOKING FORM CHANGE
  // =========================================================
  const handleBookingChange = (e) => {
    const { name, value } = e.target;

    setBookingForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // OPEN ADD BOOKING
  // =========================================================
  const openAddBooking = () => {
    setEditingBooking(null);

    setBookingForm({
      userId: users.length > 0 ? users[0]._id : "",
      destination: "",
      category: "Hotel",
      amount: "",
      totalBudget: "",
      days: "",
      bookingDate: "",
      bookingTime: "",
      status: "Confirmed",
    });

    setBookingMessage("");
    setBookingMessageType("");
    setShowBookingForm(true);
  };

  // =========================================================
  // OPEN EDIT BOOKING
  // =========================================================
  const openEditBooking = (booking) => {
    setEditingBooking(booking);

    let formattedDate = "";

    if (booking.bookingDate) {
      const date = new Date(booking.bookingDate);

      if (!Number.isNaN(date.getTime())) {
        const year = date.getFullYear();
        const month = String(
          date.getMonth() + 1
        ).padStart(2, "0");
        const day = String(
          date.getDate()
        ).padStart(2, "0");

        formattedDate = `${year}-${month}-${day}`;
      }
    }

    setBookingForm({
      userId:
        booking.userId?._id ||
        booking.userId ||
        "",
      destination: booking.destination || "",
      category: booking.category || "Hotel",
      amount: booking.amount ?? "",
      totalBudget: booking.totalBudget ?? "",
      days: booking.days ?? "",
      bookingDate: formattedDate,
      bookingTime: booking.bookingTime || "",
      status: booking.status || "Pending",
    });

    setBookingMessage("");
    setBookingMessageType("");
    setShowBookingForm(true);
  };

  // =========================================================
  // SAVE BOOKING
  // =========================================================
  const handleSaveBooking = async (e) => {
    e.preventDefault();

    setBookingMessage("");
    setBookingMessageType("");

    if (
      !bookingForm.userId ||
      !bookingForm.destination.trim() ||
      !bookingForm.category ||
      bookingForm.amount === "" ||
      bookingForm.totalBudget === "" ||
      bookingForm.days === "" ||
      !bookingForm.bookingDate ||
      !bookingForm.bookingTime
    ) {
      setBookingMessage(
        "Please fill all required booking details."
      );

      setBookingMessageType("error");

      return;
    }

    try {
      const url = editingBooking
        ? `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings/${editingBooking._id}`
        : "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings";

      const method = editingBooking ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: bookingForm.userId,
          destination:
            bookingForm.destination.trim(),
          category: bookingForm.category,
          amount: Number(bookingForm.amount),
          totalBudget: Number(
            bookingForm.totalBudget
          ),
          days: Number(bookingForm.days),
          bookingDate: bookingForm.bookingDate,
          bookingTime: bookingForm.bookingTime,
          status: bookingForm.status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save booking."
        );
      }

      setBookingMessage(
        editingBooking
          ? "Booking updated successfully!"
          : "Booking added successfully!"
      );

      setBookingMessageType("success");

      setShowBookingForm(false);
      setEditingBooking(null);

      await loadBookings();
      await loadDashboard();
    } catch (error) {
      console.error("Save Booking Error:", error);

      setBookingMessage(
        error.message || "Failed to save booking."
      );

      setBookingMessageType("error");
    }
  };

  // =========================================================
  // CANCEL BOOKING
  // =========================================================
  const handleCancelBooking = async (booking) => {
    const confirmCancel = window.confirm(
      `Are you sure you want to cancel booking "${booking.bookingReference}"?`
    );

    if (!confirmCancel) {
      return;
    }

    try {
      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings/${booking._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to cancel booking."
        );
      }

      setBookingMessage(
        "Booking cancelled successfully!"
      );

      setBookingMessageType("success");

      await loadBookings();
      await loadDashboard();
    } catch (error) {
      console.error(
        "Cancel Booking Error:",
        error
      );

      setBookingMessage(
        error.message ||
          "Failed to cancel booking."
      );

      setBookingMessageType("error");
    }
  };

  // =========================================================
  // DELETE BOOKING
  // =========================================================
  const handleDeleteBooking = async (booking) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to permanently delete booking "${booking.bookingReference}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/bookings/${booking._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete booking."
        );
      }

      setBookingMessage(
        "Booking deleted successfully!"
      );

      setBookingMessageType("success");

      await loadBookings();
      await loadDashboard();
    } catch (error) {
      console.error(
        "Delete Booking Error:",
        error
      );

      setBookingMessage(
        error.message ||
          "Failed to delete booking."
      );

      setBookingMessageType("error");
    }
  };

  // =========================================================
  // FILTER BOOKINGS
  // =========================================================
  const filteredBookings = bookings.filter(
    (booking) => {
      const searchText =
        bookingSearch.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        String(
          booking.bookingReference || ""
        )
          .toLowerCase()
          .includes(searchText) ||
        String(
          booking.destination || ""
        )
          .toLowerCase()
          .includes(searchText) ||
        String(
          booking.category || ""
        )
          .toLowerCase()
          .includes(searchText) ||
        String(
          booking.userId?.name ||
            booking.name ||
            ""
        )
          .toLowerCase()
          .includes(searchText) ||
        String(
          booking.userId?.email ||
            booking.email ||
            ""
        )
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        bookingStatusFilter === "All" ||
        booking.status === bookingStatusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  // =========================================================
  // HOTEL FORM CHANGE
  // =========================================================
  const handleHotelChange = (e) => {
    const { name, value } = e.target;

    setHotelForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // OPEN ADD HOTEL
  // =========================================================
  const openAddHotel = () => {
    setEditingHotel(null);

    setHotelForm({
      name: "",
      location: "",
      state: "",
      pricePerNight: "",
      description: "",
      image: "",
      rating: "",
      status: "Active",
    });

    setHotelMessage("");
    setShowHotelForm(true);
  };

  // =========================================================
  // OPEN EDIT HOTEL
  // =========================================================
  const openEditHotel = (hotel) => {
    setEditingHotel(hotel);

    setHotelForm({
      name: hotel.name || "",
      location: hotel.location || "",
      state: hotel.state || "",
      pricePerNight:
        hotel.pricePerNight ?? "",
      description: hotel.description || "",
      image: hotel.image || "",
      rating: hotel.rating ?? "",
      status: hotel.status || "Active",
    });

    setHotelMessage("");
    setShowHotelForm(true);
  };

  // =========================================================
  // SAVE HOTEL
  // =========================================================
  const handleSaveHotel = async (e) => {
    e.preventDefault();

    setHotelMessage("");
    setHotelMessageType("");

    if (
      !hotelForm.name.trim() ||
      !hotelForm.location.trim() ||
      !hotelForm.state.trim() ||
      hotelForm.pricePerNight === ""
    ) {
      setHotelMessage(
        "Please fill hotel name, location, state and price."
      );

      setHotelMessageType("error");

      return;
    }

    try {
      const url = editingHotel
        ? `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels/${editingHotel._id}`
        : "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels";

      const method = editingHotel ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: hotelForm.name.trim(),
          location:
            hotelForm.location.trim(),
          state: hotelForm.state.trim(),
          pricePerNight: Number(
            hotelForm.pricePerNight
          ),
          description:
            hotelForm.description.trim(),
          image: hotelForm.image.trim(),
          rating:
            hotelForm.rating === ""
              ? 0
              : Number(hotelForm.rating),
          status: hotelForm.status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save hotel."
        );
      }

      setHotelMessage(
        editingHotel
          ? "Hotel updated successfully!"
          : "Hotel added successfully!"
      );

      setHotelMessageType("success");

      setShowHotelForm(false);
      setEditingHotel(null);

      await loadHotels();
    } catch (error) {
      console.error(
        "Save Hotel Error:",
        error
      );

      setHotelMessage(
        error.message ||
          "Failed to save hotel."
      );

      setHotelMessageType("error");
    }
  };

  // =========================================================
  // DELETE HOTEL
  // =========================================================
  const handleDeleteHotel = async (hotel) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${hotel.name}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels/${hotel._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete hotel."
        );
      }

      setHotelMessage(
        "Hotel deleted successfully!"
      );

      setHotelMessageType("success");

      await loadHotels();
    } catch (error) {
      console.error(
        "Delete Hotel Error:",
        error
      );

      setHotelMessage(
        error.message ||
          "Failed to delete hotel."
      );

      setHotelMessageType("error");
    }
  };

  // =========================================================
  // TOGGLE HOTEL STATUS
  // =========================================================
  const handleToggleStatus = async (hotel) => {
    const newStatus =
      hotel.status === "Active"
        ? "Inactive"
        : "Active";

    try {
      const response = await fetch(
        `http://https://ai-trip-planner-backend-2gjp.onrender.com/api/hotels/${hotel._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to change hotel status."
        );
      }

      setHotelMessage(
        `Hotel marked as ${newStatus}.`
      );

      setHotelMessageType("success");

      await loadHotels();
    } catch (error) {
      console.error(
        "Toggle Status Error:",
        error
      );

      setHotelMessage(
        error.message ||
          "Failed to change hotel status."
      );

      setHotelMessageType("error");
    }
  };

  // =========================================================
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-box">
          <div className="admin-loading-icon">
            Loading
          </div>

          <h2>Loading Admin Panel...</h2>

          <p>
            Please wait while we load your dashboard.
          </p>

          <div className="admin-loading-spinner"></div>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================
  if (error) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-box admin-error-box">
          <div className="admin-loading-icon">
            Error
          </div>

          <h2>Unable to Load Dashboard</h2>

          <p>{error}</p>

          <div className="admin-error-actions">
            <button
              className="admin-retry-btn"
              onClick={loadDashboard}
            >
              Try Again
            </button>

            <button
              className="admin-home-btn"
              onClick={handleHome}
            >
              Back to Home
            </button>

            <button
              className="admin-logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN ADMIN PANEL
  // =========================================================
  return (
    <div className="admin-layout">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}
      <aside className="admin-sidebar">

        <div className="admin-sidebar-logo">
          <div className="admin-logo-icon">
            A
          </div>

          <div>
            <h2>AI Trip Planner</h2>
            <span>ADMIN PANEL</span>
          </div>
        </div>

        <div className="admin-menu-title">
          MAIN MENU
        </div>

        <button
          className={
            activeMenu === "dashboard"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() =>
            setActiveMenu("dashboard")
          }
        >
          <span>Dashboard</span>
        </button>

        <button
          className={
            activeMenu === "users"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() =>
            setActiveMenu("users")
          }
        >
          <span>Users</span>
          <small>{users.length}</small>
        </button>

        <button
          className={
            activeMenu === "bookings"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() =>
            setActiveMenu("bookings")
          }
        >
          <span>Bookings</span>
          <small>{bookings.length}</small>
        </button>

        <button
          className={
            activeMenu === "hotels"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() => {
            setActiveMenu("hotels");
            loadHotels();
          }}
        >
          <span>Hotels</span>
          <small>{hotels.length}</small>
        </button>

        <button
          className={
            activeMenu === "trips"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() =>
            setActiveMenu("trips")
          }
        >
          <span>Trips</span>
        </button>

        <button
          className={
            activeMenu === "settings"
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
          onClick={() =>
            setActiveMenu("settings")
          }
        >
          <span>Settings</span>
        </button>

        <div className="admin-sidebar-bottom">

          <button
            className="admin-sidebar-home"
            onClick={handleHome}
          >
            Back to Home
          </button>

          <button
            className="admin-sidebar-logout"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      </aside>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <main className="admin-main">

        {/* ===================================================
            HEADER
        =================================================== */}
        <header className="admin-topbar">

          <div>
            <span className="admin-control-label">
              ADMIN CONTROL CENTER
            </span>

            <h1>
              {activeMenu === "dashboard"
                ? "Dashboard"
                : activeMenu === "users"
                ? "Users"
                : activeMenu === "bookings"
                ? "Bookings"
                : activeMenu === "hotels"
                ? "Hotels Management"
                : activeMenu === "trips"
                ? "Trips"
                : "Settings"}
            </h1>
          </div>

          <div className="admin-profile-area">

            <button className="admin-notification">
              Notifications
              <span></span>
            </button>

            <div className="admin-profile">

              <div className="admin-profile-avatar">
                A
              </div>

              <div>
                <strong>Admin</strong>
                <small>Administrator</small>
              </div>

              <span>⌄</span>

            </div>

          </div>
        </header>

        {/* ===================================================
            DASHBOARD
        =================================================== */}
        {activeMenu === "dashboard" && (
          <div className="admin-content">

            <section className="admin-hero">

              <div>
                <span>
                  ADMIN CONTROL CENTER
                </span>

                <h2>
                  Welcome to Admin
                  <br />
                  Dashboard
                </h2>

                <p>
                  Manage users, bookings and
                  platform activity from one place.
                </p>
              </div>

              <div className="admin-hero-icon">
                AI
              </div>

            </section>

            {/* STATS */}
            <section className="admin-stats">

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  U
                </div>

                <div>
                  <p>Total Users</p>
                  <h3>
                    {stats.totalUsers}
                  </h3>

                  <span>
                    Registered users
                  </span>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  A
                </div>

                <div>
                  <p>Total Admins</p>
                  <h3>
                    {stats.totalAdmins}
                  </h3>

                  <span>
                    Platform admins
                  </span>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  B
                </div>

                <div>
                  <p>Total Bookings</p>
                  <h3>
                    {stats.totalBookings}
                  </h3>

                  <span>
                    All bookings
                  </span>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  ✓
                </div>

                <div>
                  <p>Confirmed</p>

                  <h3>
                    {stats.confirmedBookings}
                  </h3>

                  <span>
                    {stats.totalBookings
                      ? Math.round(
                          (stats.confirmedBookings /
                            stats.totalBookings) *
                            100
                        )
                      : 0}
                    % of total
                  </span>
                </div>
              </div>

              <div className="admin-stat-card cancelled-card">
                <div className="admin-stat-icon">
                  ×
                </div>

                <div>
                  <p>Cancelled</p>

                  <h3>
                    {stats.cancelledBookings}
                  </h3>

                  <span>
                    {stats.totalBookings
                      ? Math.round(
                          (stats.cancelledBookings /
                            stats.totalBookings) *
                            100
                        )
                      : 0}
                    % of total
                  </span>
                </div>
              </div>

            </section>

            {/* USERS */}
            <section className="admin-section">

              <div className="admin-section-header">

                <div>
                  <span>
                    USER MANAGEMENT
                  </span>

                  <h2>
                    Registered Users
                  </h2>
                </div>

                <span className="admin-count">
                  {users.length} Users
                </span>

              </div>

              <div className="admin-table-wrapper">

                <table className="admin-table">

                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>State</th>
                      <th>District</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {users.length > 0 ? (
                      users.map((user) => (
                        <tr key={user._id}>

                          <td>
                            <div className="admin-user-name">

                              <span className="admin-user-avatar">
                                {user.name
                                  ?.charAt(0)
                                  ?.toUpperCase() ||
                                  "U"}
                              </span>

                              <span>
                                {user.name ||
                                  "Unknown"}
                              </span>

                            </div>
                          </td>

                          <td>
                            {user.email || "-"}
                          </td>

                          <td>
                            {user.mobile || "-"}
                          </td>

                          <td>
                            {user.state || "-"}
                          </td>

                          <td>
                            {user.district || "-"}
                          </td>

                          <td>

                            <span
                              className={
                                user.isVerified
                                  ? "admin-status verified"
                                  : "admin-status unverified"
                              }
                            >
                              {user.isVerified
                                ? "Verified"
                                : "Not Verified"}
                            </span>

                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="admin-empty"
                        >
                          No users registered yet.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            </section>

          </div>
        )}

        {/* ===================================================
            USERS
        =================================================== */}
        {activeMenu === "users" && (
          <div className="admin-content">

            <section className="admin-page-title">

              <span>
                USER MANAGEMENT
              </span>

              <h2>
                Registered Users
              </h2>

              <p>
                View registered users and their
                account details.
              </p>

            </section>

            <section className="admin-section">

              <div className="admin-table-wrapper">

                <table className="admin-table">

                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>State</th>
                      <th>District</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {users.length > 0 ? (
                      users.map((user) => (
                        <tr key={user._id}>

                          <td>
                            <div className="admin-user-name">

                              <span className="admin-user-avatar">
                                {user.name
                                  ?.charAt(0)
                                  ?.toUpperCase() ||
                                  "U"}
                              </span>

                              {user.name}

                            </div>
                          </td>

                          <td>
                            {user.email}
                          </td>

                          <td>
                            {user.mobile || "-"}
                          </td>

                          <td>
                            {user.state || "-"}
                          </td>

                          <td>
                            {user.district || "-"}
                          </td>

                          <td>

                            <span
                              className={
                                user.isVerified
                                  ? "admin-status verified"
                                  : "admin-status unverified"
                              }
                            >
                              {user.isVerified
                                ? "Verified"
                                : "Not Verified"}
                            </span>

                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="admin-empty"
                        >
                          No users found.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            </section>

          </div>
        )}

        {/* ===================================================
            BOOKINGS
        =================================================== */}
        {activeMenu === "bookings" && (
          <div className="admin-content">

            <section className="admin-page-title">

              <span>
                BOOKING MANAGEMENT
              </span>

              <h2>
                Recent Bookings
              </h2>

              <p>
                View and manage customer bookings.
              </p>

            </section>

            {/* BOOKING MESSAGE */}
            {bookingMessage && (
              <div
                className={
                  bookingMessageType ===
                  "success"
                    ? "hotel-message success"
                    : "hotel-message error"
                }
              >
                {bookingMessage}
              </div>
            )}

            {/* BOOKING TOOLBAR */}
            <section className="admin-section">

              <div className="admin-section-header">

                <div>
                  <span>
                    BOOKING DATABASE
                  </span>

                  <h2>
                    All Bookings
                  </h2>
                </div>

                <button
                  className="add-hotel-btn"
                  onClick={openAddBooking}
                >
                  + Add Booking
                </button>

              </div>

              {/* SEARCH + FILTER */}
              <div
                className="booking-controls"
                style={{
                  display: "flex",
                  gap: "15px",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                }}
              >

                <input
                  type="text"
                  value={bookingSearch}
                  onChange={(e) =>
                    setBookingSearch(
                      e.target.value
                    )
                  }
                  placeholder="Search by reference, user, destination..."
                  style={{
                    flex: "1",
                    minWidth: "250px",
                    padding: "12px 15px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                />

                <select
                  value={bookingStatusFilter}
                  onChange={(e) =>
                    setBookingStatusFilter(
                      e.target.value
                    )
                  }
                  style={{
                    minWidth: "160px",
                    padding: "12px 15px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  <option value="All">
                    All Status
                  </option>

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Confirmed">
                    Confirmed
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>

              </div>

              {bookingLoading ? (
                <div className="hotel-loading">

                  <div className="hotel-spinner"></div>

                  <p>
                    Loading bookings...
                  </p>

                </div>
              ) : (
                <div className="admin-table-wrapper">

                  <table className="admin-table booking-table">

                    <thead>

                      <tr>
                        <th>Reference</th>
                        <th>User</th>
                        <th>Destination</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>

                    </thead>

                    <tbody>

                      {filteredBookings.length > 0 ? (

                        filteredBookings.map(
                          (booking) => (

                            <tr
                              key={
                                booking._id
                              }
                            >

                              {/* REFERENCE */}
                              <td>
                                <strong>
                                  {booking.bookingReference ||
                                    "-"}
                                </strong>
                              </td>

                              {/* USER */}
                              <td>

                                <div className="admin-user-name">

                                  <span className="admin-user-avatar">
                                    {booking.userId
                                      ?.name
                                      ?.charAt(
                                        0
                                      )
                                      ?.toUpperCase() ||
                                      "U"}
                                  </span>

                                  <span>
                                    {booking
                                      .userId
                                      ?.name ||
                                      booking.name ||
                                      "Unknown"}
                                  </span>

                                </div>

                              </td>

                              {/* DESTINATION */}
                              <td>
                                {booking.destination ||
                                  "-"}
                              </td>

                              {/* CATEGORY */}
                              <td>
                                {booking.category ||
                                  "-"}
                              </td>

                              {/* AMOUNT */}
                              <td>
                                <strong>
                                  ₹
                                  {Number(
                                    booking.amount ??
                                      0
                                  ).toLocaleString(
                                    "en-IN"
                                  )}
                                </strong>
                              </td>

                              {/* DATE */}
                              <td>
                                <span className="booking-date">
                                  {formatBookingDate(
                                    booking
                                  )}
                                </span>
                              </td>

                              {/* TIME */}
                              <td>
                                <span className="booking-time">
                                  {formatBookingTime(
                                    booking
                                  )}
                                </span>
                              </td>

                              {/* STATUS */}
                              <td>

                                <span
                                  className={
                                    booking.status ===
                                    "Confirmed"
                                      ? "admin-status verified"
                                      : booking.status ===
                                        "Cancelled"
                                      ? "admin-status cancelled"
                                      : "admin-status pending"
                                  }
                                >
                                  {booking.status ||
                                    "Pending"}
                                </span>

                              </td>

                              {/* ACTIONS */}
                              <td>

                                <div
                                  className="hotel-actions"
                                  style={{
                                    display:
                                      "flex",
                                    gap: "6px",
                                  }}
                                >

                                  <button
                                    className="booking-view-btn"
                                    onClick={() =>
                                      handleViewBooking(
                                        booking
                                      )
                                    }
                                    title="View Booking"
                                  >
                                    View
                                  </button>

                                  <button
                                    className="hotel-edit-btn"
                                    onClick={() =>
                                      openEditBooking(
                                        booking
                                      )
                                    }
                                    title="Edit Booking"
                                  >
                                    Edit
                                  </button>

                                  {booking.status !==
                                    "Cancelled" && (
                                    <button
                                      className="hotel-delete-btn"
                                      onClick={() =>
                                        handleCancelBooking(
                                          booking
                                        )
                                      }
                                      title="Cancel Booking"
                                    >
                                      Cancel
                                    </button>
                                  )}

                                  <button
                                    className="hotel-delete-btn"
                                    onClick={() =>
                                      handleDeleteBooking(
                                        booking
                                      )
                                    }
                                    title="Delete Booking"
                                  >
                                    Delete
                                  </button>

                                </div>

                              </td>

                            </tr>

                          )
                        )

                      ) : (

                        <tr>

                          <td
                            colSpan="9"
                            className="admin-empty"
                          >
                            {bookings.length === 0
                              ? "No bookings available."
                              : "No bookings match your search or filter."}
                          </td>

                        </tr>

                      )}

                    </tbody>

                  </table>

                </div>
              )}

            </section>

          </div>
        )}

        {/* ===================================================
            BOOKING FORM
        =================================================== */}
        {showBookingForm && (
          <div className="booking-modal-overlay">

            <div
              className="booking-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <div className="booking-modal-header">

                <div>

                  <span>
                    {editingBooking
                      ? "EDIT BOOKING"
                      : "ADD BOOKING"}
                  </span>

                  <h2>
                    {editingBooking
                      ? "Update Booking"
                      : "Create Booking"}
                  </h2>

                </div>

                <button
                  className="booking-modal-close"
                  onClick={() =>
                    setShowBookingForm(false)
                  }
                >
                  ×
                </button>

              </div>

              <form
                onSubmit={handleSaveBooking}
              >

                <div
                  className="booking-modal-body"
                  style={{
                    gridTemplateColumns:
                      "repeat(2, 1fr)",
                  }}
                >

                  {/* USER */}
                  <div className="hotel-input-group">

                    <label>
                      User *
                    </label>

                    <select
                      name="userId"
                      value={
                        bookingForm.userId
                      }
                      onChange={
                        handleBookingChange
                      }
                    >

                      <option value="">
                        Select User
                      </option>

                      {users.map((user) => (
                        <option
                          key={user._id}
                          value={user._id}
                        >
                          {user.name} -{" "}
                          {user.email}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* DESTINATION */}
                  <div className="hotel-input-group">

                    <label>
                      Destination *
                    </label>

                    <input
                      type="text"
                      name="destination"
                      value={
                        bookingForm.destination
                      }
                      onChange={
                        handleBookingChange
                      }
                      placeholder="e.g. Manali"
                    />

                  </div>

                  {/* CATEGORY */}
                  <div className="hotel-input-group">

                    <label>
                      Category *
                    </label>

                    <select
                      name="category"
                      value={
                        bookingForm.category
                      }
                      onChange={
                        handleBookingChange
                      }
                    >

                      <option value="Hotel">
                        Hotel
                      </option>

                      <option value="Transport">
                        Transport
                      </option>

                      <option value="Food & Meals">
                        Food & Meals
                      </option>

                      <option value="Historical Places">
                        Historical Places
                      </option>

                      <option value="Nature">
                        Nature
                      </option>

                      <option value="Adventure">
                        Adventure
                      </option>

                      <option value="Culture">
                        Culture
                      </option>

                      <option value="Shopping">
                        Shopping
                      </option>

                      <option value="Emergency & Miscellaneous">
                        Emergency & Miscellaneous
                      </option>

                    </select>

                  </div>

                  {/* AMOUNT */}
                  <div className="hotel-input-group">

                    <label>
                      Amount *
                    </label>

                    <input
                      type="number"
                      name="amount"
                      value={
                        bookingForm.amount
                      }
                      onChange={
                        handleBookingChange
                      }
                      placeholder="5000"
                      min="0"
                    />

                  </div>

                  {/* TOTAL BUDGET */}
                  <div className="hotel-input-group">

                    <label>
                      Total Budget *
                    </label>

                    <input
                      type="number"
                      name="totalBudget"
                      value={
                        bookingForm.totalBudget
                      }
                      onChange={
                        handleBookingChange
                      }
                      placeholder="15000"
                      min="0"
                    />

                  </div>

                  {/* DAYS */}
                  <div className="hotel-input-group">

                    <label>
                      Days *
                    </label>

                    <input
                      type="number"
                      name="days"
                      value={
                        bookingForm.days
                      }
                      onChange={
                        handleBookingChange
                      }
                      placeholder="4"
                      min="1"
                    />

                  </div>

                  {/* DATE */}
                  <div className="hotel-input-group">

                    <label>
                      Booking Date *
                    </label>

                    <input
                      type="date"
                      name="bookingDate"
                      value={
                        bookingForm.bookingDate
                      }
                      onChange={
                        handleBookingChange
                      }
                    />

                  </div>

                  {/* TIME */}
                  <div className="hotel-input-group">

                    <label>
                      Booking Time *
                    </label>

                    <input
                      type="time"
                      name="bookingTime"
                      value={
                        bookingForm.bookingTime
                      }
                      onChange={
                        handleBookingChange
                      }
                    />

                  </div>

                  {/* STATUS */}
                  <div className="hotel-input-group">

                    <label>
                      Status
                    </label>

                    <select
                      name="status"
                      value={
                        bookingForm.status
                      }
                      onChange={
                        handleBookingChange
                      }
                    >

                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Confirmed">
                        Confirmed
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>

                    </select>

                  </div>

                </div>

                <div className="hotel-form-actions">

                  <button
                    type="button"
                    className="cancel-hotel-btn"
                    onClick={() =>
                      setShowBookingForm(
                        false
                      )
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-hotel-btn"
                  >
                    {editingBooking
                      ? "Update Booking"
                      : "Save Booking"}
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

        {/* ===================================================
            HOTELS MANAGEMENT
        =================================================== */}
        {activeMenu === "hotels" && (
          <div className="admin-content">

            <section className="admin-page-title hotel-page-heading">

              <div>

                <span>
                  HOTEL MANAGEMENT
                </span>

                <h2>
                  Manage Hotels
                </h2>

                <p>
                  Add, edit, remove and control
                  hotel prices.
                </p>

              </div>

              <button
                className="add-hotel-btn"
                onClick={openAddHotel}
              >
                + Add Hotel
              </button>

            </section>

            {/* MESSAGE */}
            {hotelMessage && (
              <div
                className={
                  hotelMessageType ===
                  "success"
                    ? "hotel-message success"
                    : "hotel-message error"
                }
              >
                {hotelMessage}
              </div>
            )}

            {/* HOTEL FORM */}
            {showHotelForm && (
              <section className="hotel-form-card">

                <div className="hotel-form-header">

                  <div>

                    <span>
                      {editingHotel
                        ? "EDIT HOTEL"
                        : "ADD NEW HOTEL"}
                    </span>

                    <h2>
                      {editingHotel
                        ? "Update Hotel Details"
                        : "Create Hotel"}
                    </h2>

                  </div>

                  <button
                    className="close-form-btn"
                    onClick={() =>
                      setShowHotelForm(
                        false
                      )
                    }
                  >
                    ×
                  </button>

                </div>

                <form
                  onSubmit={handleSaveHotel}
                >

                  <div className="hotel-form-grid">

                    <div className="hotel-input-group">

                      <label>
                        Hotel Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={
                          hotelForm.name
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="Enter hotel name"
                      />

                    </div>

                    <div className="hotel-input-group">

                      <label>
                        Location *
                      </label>

                      <input
                        type="text"
                        name="location"
                        value={
                          hotelForm.location
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="e.g. Manali"
                      />

                    </div>

                    <div className="hotel-input-group">

                      <label>
                        State *
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={
                          hotelForm.state
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="e.g. Himachal Pradesh"
                      />

                    </div>

                    <div className="hotel-input-group">

                      <label>
                        Price Per Night *
                      </label>

                      <input
                        type="number"
                        name="pricePerNight"
                        value={
                          hotelForm.pricePerNight
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="2500"
                        min="0"
                      />

                    </div>

                    <div className="hotel-input-group">

                      <label>
                        Rating
                      </label>

                      <input
                        type="number"
                        name="rating"
                        value={
                          hotelForm.rating
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="4.5"
                        min="0"
                        max="5"
                        step="0.1"
                      />

                    </div>

                    <div className="hotel-input-group">

                      <label>
                        Status
                      </label>

                      <select
                        name="status"
                        value={
                          hotelForm.status
                        }
                        onChange={
                          handleHotelChange
                        }
                      >

                        <option value="Active">
                          Active
                        </option>

                        <option value="Inactive">
                          Inactive
                        </option>

                      </select>

                    </div>

                    <div className="hotel-input-group full-width">

                      <label>
                        Image URL
                      </label>

                      <input
                        type="text"
                        name="image"
                        value={
                          hotelForm.image
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="Hotel image URL"
                      />

                    </div>

                    <div className="hotel-input-group full-width">

                      <label>
                        Description
                      </label>

                      <textarea
                        name="description"
                        value={
                          hotelForm.description
                        }
                        onChange={
                          handleHotelChange
                        }
                        placeholder="Enter hotel description"
                        rows="4"
                      ></textarea>

                    </div>

                  </div>

                  <div className="hotel-form-actions">

                    <button
                      type="button"
                      className="cancel-hotel-btn"
                      onClick={() =>
                        setShowHotelForm(
                          false
                        )
                      }
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="save-hotel-btn"
                    >
                      {editingHotel
                        ? "Update Hotel"
                        : "Save Hotel"}
                    </button>

                  </div>

                </form>

              </section>
            )}

            {/* HOTEL TABLE */}
            <section className="admin-section">

              <div className="admin-section-header">

                <div>

                  <span>
                    HOTEL DATABASE
                  </span>

                  <h2>
                    All Hotels
                  </h2>

                </div>

                <span className="admin-count">
                  {hotels.length} Hotels
                </span>

              </div>

              {hotelLoading ? (

                <div className="hotel-loading">

                  <div className="hotel-spinner"></div>

                  <p>
                    Loading hotels...
                  </p>

                </div>

              ) : hotels.length === 0 ? (

                <div className="hotel-empty">

                  <div>
                    Hotels
                  </div>

                  <h3>
                    No Hotels Added
                  </h3>

                  <p>
                    Add your first hotel to
                    manage hotel prices and
                    availability.
                  </p>

                  <button
                    className="add-hotel-btn"
                    onClick={openAddHotel}
                  >
                    + Add First Hotel
                  </button>

                </div>

              ) : (

                <div className="admin-table-wrapper">

                  <table className="admin-table hotel-table">

                    <thead>

                      <tr>
                        <th>Hotel</th>
                        <th>Location</th>
                        <th>State</th>
                        <th>Price / Night</th>
                        <th>Rating</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>

                    </thead>

                    <tbody>

                      {hotels.map(
                        (hotel) => (

                          <tr
                            key={
                              hotel._id
                            }
                          >

                            <td>

                              <div className="hotel-name-cell">

                                <div className="hotel-mini-icon">
                                  H
                                </div>

                                <div>

                                  <strong>
                                    {hotel.name}
                                  </strong>

                                  <small>
                                    Hotel
                                  </small>

                                </div>

                              </div>

                            </td>

                            <td>
                              {hotel.location}
                            </td>

                            <td>
                              {hotel.state}
                            </td>

                            <td>

                              <strong className="hotel-price">
                                ₹
                                {Number(
                                  hotel.pricePerNight
                                ).toLocaleString(
                                  "en-IN"
                                )}
                              </strong>

                            </td>

                            <td>
                              {hotel.rating ||
                                0}
                            </td>

                            <td>

                              <button
                                className={
                                  hotel.status ===
                                  "Active"
                                    ? "hotel-status active"
                                    : "hotel-status inactive"
                                }
                                onClick={() =>
                                  handleToggleStatus(
                                    hotel
                                  )
                                }
                              >
                                {hotel.status ===
                                "Active"
                                  ? "Active"
                                  : "Inactive"}
                              </button>

                            </td>

                            <td>

                              <div className="hotel-actions">

                                <button
                                  className="hotel-edit-btn"
                                  onClick={() =>
                                    openEditHotel(
                                      hotel
                                    )
                                  }
                                  title="Edit Hotel"
                                >
                                  Edit
                                </button>

                                <button
                                  className="hotel-delete-btn"
                                  onClick={() =>
                                    handleDeleteHotel(
                                      hotel
                                    )
                                  }
                                  title="Delete Hotel"
                                >
                                  Delete
                                </button>

                              </div>

                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              )}

            </section>

          </div>
        )}

        {/* ===================================================
            TRIPS
        =================================================== */}
        {activeMenu === "trips" && (
          <div className="admin-content">

            <section className="admin-page-title">

              <span>
                TRIP MANAGEMENT
              </span>

              <h2>
                Trips
              </h2>

              <p>
                Trip management module will be
                connected here.
              </p>

            </section>

          </div>
        )}

        {/* ===================================================
            SETTINGS
        =================================================== */}
        {activeMenu === "settings" && (
          <div className="admin-content">

            <section className="admin-page-title">

              <span>
                ADMIN SETTINGS
              </span>

              <h2>
                Settings
              </h2>

              <p>
                Admin settings module will be
                added here.
              </p>

            </section>

          </div>
        )}

      </main>

      {/* =====================================================
          BOOKING DETAILS MODAL
      ===================================================== */}
      {showBookingDetails &&
        selectedBooking && (

          <div
            className="booking-modal-overlay"
            onClick={
              closeBookingDetails
            }
          >

            <div
              className="booking-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              {/* HEADER */}
              <div className="booking-modal-header">

                <div>

                  <span>
                    BOOKING DETAILS
                  </span>

                  <h2>
                    Booking Information
                  </h2>

                </div>

                <button
                  className="booking-modal-close"
                  onClick={
                    closeBookingDetails
                  }
                >
                  ×
                </button>

              </div>

              {/* BODY */}
              <div className="booking-modal-body">

                <div className="booking-detail-card">

                  <span>
                    Booking Reference
                  </span>

                  <strong>
                    {selectedBooking.bookingReference ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    User
                  </span>

                  <strong>
                    {selectedBooking.userId
                      ?.name ||
                      selectedBooking.name ||
                      "Unknown"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Email
                  </span>

                  <strong>
                    {selectedBooking.userId
                      ?.email ||
                      selectedBooking.email ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Mobile
                  </span>

                  <strong>
                    {selectedBooking.userId
                      ?.mobile ||
                      selectedBooking.mobile ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Destination
                  </span>

                  <strong>
                    {selectedBooking.destination ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Category
                  </span>

                  <strong>
                    {selectedBooking.category ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Amount
                  </span>

                  <strong>
                    ₹
                    {Number(
                      selectedBooking.amount ??
                        0
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Total Budget
                  </span>

                  <strong>
                    ₹
                    {Number(
                      selectedBooking.totalBudget ??
                        0
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Days
                  </span>

                  <strong>
                    {selectedBooking.days ||
                      "-"}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Date
                  </span>

                  <strong>
                    {formatBookingDate(
                      selectedBooking
                    )}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Time
                  </span>

                  <strong>
                    {formatBookingTime(
                      selectedBooking
                    )}
                  </strong>

                </div>

                <div className="booking-detail-card">

                  <span>
                    Status
                  </span>

                  <strong>
                    {selectedBooking.status ||
                      "Pending"}
                  </strong>

                </div>

              </div>

              {/* FOOTER */}
              <div className="booking-modal-footer">

                <button
                  className="booking-modal-done"
                  onClick={
                    closeBookingDetails
                  }
                >
                  Close
                </button>

                <button
                  className="hotel-edit-btn"
                  onClick={() => {
                    closeBookingDetails();
                    openEditBooking(
                      selectedBooking
                    );
                  }}
                >
                  Edit
                </button>

                {selectedBooking.status !==
                  "Cancelled" && (
                  <button
                    className="hotel-delete-btn"
                    onClick={() => {
                      closeBookingDetails();
                      handleCancelBooking(
                        selectedBooking
                      );
                    }}
                  >
                    Cancel Booking
                  </button>
                )}

              </div>

            </div>

          </div>
        )}

    </div>
  );
}

export default AdminPanel;