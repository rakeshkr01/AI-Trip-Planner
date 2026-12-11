import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!email.trim() || !password) {
      setMessage("Please enter admin email and password.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid admin email or password."
        );
      }

      if (!data.token) {
        throw new Error("Admin token was not received.");
      }

      // Save admin token
      localStorage.setItem("adminToken", data.token);

      // Save admin details
      if (data.admin) {
        localStorage.setItem(
          "admin",
          JSON.stringify(data.admin)
        );
      }

      // Success message
      setMessage("Admin login successful!");
      setMessageType("success");

      // Full page redirect so App.jsx reads fresh adminToken
      setTimeout(() => {
        window.location.href = "/admin";
      }, 1200);

    } catch (error) {
      console.error("Admin Login Error:", error);

      setMessage(
        error.message || "Admin login failed."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">

      {/* ================= BACKGROUND ================= */}

      <div className="admin-login-background">

        <div className="admin-login-orb orb-one"></div>

        <div className="admin-login-orb orb-two"></div>

        <div className="admin-login-orb orb-three"></div>

      </div>


      {/* ================= LOGIN CARD ================= */}

      <div className="admin-login-card">

        {/* ICON */}

        <div className="admin-login-icon-wrapper">
          <div className="admin-login-icon">
            🛡️
          </div>
        </div>


        {/* HEADING */}

        <div className="admin-login-heading">

          <span className="admin-login-small-title">
            ADMIN CONTROL CENTER
          </span>

          <h1>
            Welcome Back
          </h1>

          <p>
            Sign in to manage your AI Trip Planner platform.
          </p>

        </div>


        {/* MESSAGE */}

        {message && (
          <div
            className={`admin-login-message ${messageType}`}
          >
            <span>
              {messageType === "success" ? "✓" : "!"}
            </span>

            <p>
              {message}
            </p>
          </div>
        )}


        {/* ================= FORM ================= */}

        <form
          onSubmit={handleLogin}
          className="admin-login-form"
        >

          {/* EMAIL */}

          <div className="admin-input-group">

            <label htmlFor="admin-email">
              Admin Email
            </label>

            <div className="admin-input-box">

              <span className="admin-input-icon">
                
              </span>

              <input
                id="admin-email"
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                autoComplete="email"
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div className="admin-input-group">

            <label htmlFor="admin-password">
              Password
            </label>

            <div className="admin-input-box">

              <span className="admin-input-icon">
                
              </span>

              <input
                id="admin-password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter admin password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete="current-password"
              />

              <button
                type="button"
                className="admin-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="admin-spinner"></span>
                Logging in...
              </>
            ) : (
              <>
                
                Admin Login
              </>
            )}

          </button>

        </form>


        {/* BACK TO HOME */}

        <div className="admin-login-footer">

          <button
            type="button"
            className="admin-back-home"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            <span>←</span>
            Back to Home
          </button>

        </div>


        {/* SECURITY */}

        <div className="admin-security-note">

          

          <p>
            Authorized administrators only
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;