import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleContinue = (e) => {
    e.preventDefault();

    setMessage("");

    const cleanEmail = email.trim().toLowerCase();

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Password and confirm password do not match.");
      return;
    }

    sessionStorage.setItem(
      "pendingRegistration",
      JSON.stringify({
        email: cleanEmail,
        password
      })
    );

    navigate("/registration");
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-image signup-image">
          <div>
            <span>🌍</span>

            <h2>
              Create Your
              <br />
              Account
            </h2>

            <p>
              Start your smart travel journey with AI Trip Planner.
            </p>
          </div>
        </div>

        <div className="auth-form">

          <div className="auth-logo">
            ✈️ AI Trip Planner
          </div>

          <h1>Create Account</h1>

          <p className="auth-subtitle">
            Step 1 — Create your account credentials.
          </p>

          {message && (
            <div className="login-page-message error">
              <span>!</span>
              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleContinue}>

            <label>Email ID</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              autoComplete="new-password"
              required
            />

            <button
              type="submit"
              className="auth-btn"
            >
              Continue
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;