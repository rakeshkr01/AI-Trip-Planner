import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginMessage("");

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setLoginMessage(
        "Please enter email, password and confirm password."
      );
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setLoginMessage(
        "Password and confirm password do not match."
      );
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setLoginMessage("Login successful!");
        setMessageType("success");

        setTimeout(() => {
          navigate("/");
          window.location.reload();
        }, 800);
      } else {
        setLoginMessage(
          data.message || "Invalid email or password."
        );
        setMessageType("error");
      }
    } catch (error) {
      console.error("Login Error:", error);
      setLoginMessage("Unable to connect to the server.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-image">
          <div>
            <span> </span>

            <h2>
              Travel Smarter
              <br />
              with AI
            </h2>

            <p>
              Plan your perfect journey with personalized
              recommendations and smart travel planning.
            </p>
          </div>
        </div>

        <div className="auth-form">

          <div className="auth-logo">
             AI Trip Planner
          </div>

          <h1>Welcome Back!</h1>

          <p className="auth-subtitle">
            Login to continue your smart travel journey.
          </p>

          {loginMessage && (
            <div className={`login-page-message ${messageType}`}>
              <span>
                {messageType === "success" ? "✓" : "!"}
              </span>

              <p>{loginMessage}</p>
            </div>
          )}

          <form onSubmit={handleLogin}>

            <label>Email ID</label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              autoComplete="current-password"
              required
            />

            <div className="forgot-password">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="auth-btn"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/signup">
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;