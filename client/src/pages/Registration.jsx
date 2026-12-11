import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Registration() {
  const navigate = useNavigate();

  const pendingData = JSON.parse(
    sessionStorage.getItem("pendingRegistration") || "{}"
  );

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [pincode, setPincode] = useState("");

  const [email] = useState(pendingData.email || "");
  const [password, setPassword] = useState(
    pendingData.password || ""
  );
  const [confirmPassword, setConfirmPassword] = useState(
    pendingData.password || ""
  );

  const [mobile, setMobile] = useState("");

  const [verificationMethod, setVerificationMethod] =
    useState("");

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setMessage("");

    if (
      !name.trim() ||
      !address.trim() ||
      !state.trim() ||
      !district.trim() ||
      !pincode.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !mobile.trim()
    ) {
      setMessage("Please fill all required fields.");
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage(
        "Password and confirm password do not match."
      );
      setMessageType("error");
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      setMessage("Please enter a valid 6 digit pincode.");
      setMessageType("error");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setMessage(
        "Please enter a valid 10 digit mobile number."
      );
      setMessageType("error");
      return;
    }

    if (!verificationMethod) {
      setMessage(
        "Please select Email OTP or Mobile OTP."
      );
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/auth/send-registration-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            address: address.trim(),
            state: state.trim(),
            district: district.trim(),
            pincode,
            email: email.trim().toLowerCase(),
            password,
            confirmPassword,
            mobile,
            verificationMethod
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setOtpSent(true);

        setMessage(
          data.message ||
            `OTP sent to your ${
              verificationMethod === "email"
                ? "email"
                : "mobile number"
            }.`
        );

        setMessageType("success");
      } else {
        setMessage(
          data.message || "Unable to send OTP."
        );
        setMessageType("error");
      }
    } catch (error) {
      setMessage(
        "Unable to connect to the server."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleRegistration = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!otp.trim()) {
      setMessage("Please enter OTP.");
      setMessageType("error");
      return;
    }

    if (!/^[0-9]{6}$/.test(otp)) {
      setMessage("Please enter a valid 6 digit OTP.");
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage(
        "Password and confirm password do not match."
      );
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/auth/verify-registration-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            address: address.trim(),
            state: state.trim(),
            district: district.trim(),
            pincode,
            email: email.trim().toLowerCase(),
            password,
            confirmPassword,
            mobile,
            otp: otp.trim(),
            verificationMethod
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(
          data.message ||
            "Registration completed successfully!"
        );

        setMessageType("success");

        sessionStorage.removeItem(
          "pendingRegistration"
        );

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setMessage(
          data.message || "Invalid OTP."
        );
        setMessageType("error");
      }
    } catch (error) {
      setMessage(
        "Unable to connect to the server."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-image signup-image">
          <div>
            <span>✈️</span>

            <h2>
              Complete Your
              <br />
              Registration
            </h2>

            <p>
              Enter your details and verify your account.
            </p>
          </div>
        </div>

        <div className="auth-form">

          <div className="auth-logo">
            ✈️ AI Trip Planner
          </div>

          <h1>Registration</h1>

          <p className="auth-subtitle">
            Step 2 — Complete your account details.
          </p>

          {message && (
            <div
              className={`login-page-message ${messageType}`}
            >
              <span>
                {messageType === "success" ? "✓" : "!"}
              </span>

              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleRegistration}>

            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Address</label>

            <input
              type="text"
              placeholder="House No, Street, Village"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              required
            />

            <label>State</label>

            <input
              type="text"
              placeholder="Enter your state"
              value={state}
              onChange={(e) =>
                setState(e.target.value)
              }
              required
            />

            <label>District</label>

            <input
              type="text"
              placeholder="Enter your district"
              value={district}
              onChange={(e) =>
                setDistrict(e.target.value)
              }
              required
            />

            <label>Pincode</label>

            <input
              type="text"
              placeholder="Enter 6 digit pincode"
              value={pincode}
              onChange={(e) =>
                setPincode(
                  e.target.value.replace(/\D/g, "")
                )
              }
              maxLength="6"
              required
            />

            <label>Email ID</label>

            <input
              type="email"
              value={email}
              readOnly
            />

            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

            <label>Confirm Password</label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              required
            />

            <label>Mobile Number</label>

            <input
              type="tel"
              placeholder="Enter 10 digit mobile number"
              value={mobile}
              onChange={(e) =>
                setMobile(
                  e.target.value.replace(/\D/g, "")
                )
              }
              maxLength="10"
              required
            />

            <label>Verify Account With</label>

            <div className="otp-method-options">

              <label>
                <input
                  type="radio"
                  name="verificationMethod"
                  value="email"
                  checked={
                    verificationMethod === "email"
                  }
                  onChange={(e) =>
                    setVerificationMethod(
                      e.target.value
                    )
                  }
                />
                📧 Email OTP
              </label>

              <label>
                <input
                  type="radio"
                  name="verificationMethod"
                  value="mobile"
                  checked={
                    verificationMethod === "mobile"
                  }
                  onChange={(e) =>
                    setVerificationMethod(
                      e.target.value
                    )
                  }
                />
                📱 Mobile OTP
              </label>

            </div>

            {!otpSent && (
              <button
                type="button"
                className="auth-btn"
                onClick={handleSendOtp}
                disabled={loading}
              >
                {loading
                  ? "Sending OTP..."
                  : "Send OTP"}
              </button>
            )}

            {otpSent && (
              <>
                <label>
                  Enter{" "}
                  {verificationMethod === "email"
                    ? "Email"
                    : "Mobile"}{" "}
                  OTP
                </label>

                <input
                  type="text"
                  placeholder="Enter 6 digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(
                        /\D/g,
                        ""
                      )
                    )
                  }
                  maxLength="6"
                  required
                />

                <button
                  type="submit"
                  className="auth-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Verifying..."
                    : "Verify OTP & Create Account"}
                </button>
              </>
            )}

          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              style={{
                border: "none",
                background: "none",
                color: "#2563eb",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              Login
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Registration;