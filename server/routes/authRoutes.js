const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const twilio = require("twilio");
const User = require("../models/User");

const router = express.Router();

const registrationOtps = new Map();

const emailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const twilioClient =
  process.env.TWILIO_ACCOUNT_SID?.startsWith("AC") &&
  process.env.TWILIO_AUTH_TOKEN
    ? twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      )
    : null;
function generateOtp() {
  return Math.floor(
    100000 + Math.random() * 900000
  ).toString();
}

async function sendEmailOtp(email, otp) {
  try {
    await emailTransporter.verify();

    const info = await emailTransporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "AI Trip Planner Registration OTP",
      text: `Your AI Trip Planner registration OTP is ${otp}. This OTP is valid for 10 minutes.`
    });

    console.log("Email OTP sent successfully:", info.messageId);
  } catch (error) {
    console.error("Email OTP Error:", error);
    throw error;
  }
}

async function sendMobileOtp(mobile, otp) {
  if (!twilioClient) {
    throw new Error("Twilio is not configured.");
  }

  await twilioClient.messages.create({
    body: `Your AI Trip Planner registration OTP is ${otp}. It is valid for 10 minutes.`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: `+91${mobile}`
  });
}

router.post(
  "/send-registration-otp",
  async (req, res) => {
    try {
      const {
        name,
        address,
        state,
        district,
        pincode,
        email,
        password,
        confirmPassword,
        mobile,
        verificationMethod
      } = req.body;

      if (
        !name ||
        !address ||
        !state ||
        !district ||
        !pincode ||
        !email ||
        !password ||
        !confirmPassword ||
        !mobile ||
        !verificationMethod
      ) {
        return res.status(400).json({
          message: "Please fill all fields."
        });
      }

      const cleanEmail = email.trim().toLowerCase();
      const cleanMobile = mobile.trim();

      if (!/^[0-9]{6}$/.test(pincode)) {
        return res.status(400).json({
          message: "Invalid pincode."
        });
      }

      if (!/^[0-9]{10}$/.test(cleanMobile)) {
        return res.status(400).json({
          message: "Invalid mobile number."
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          message:
            "Password must be at least 6 characters."
        });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({
          message:
            "Password and confirm password do not match."
        });
      }

      if (
        verificationMethod !== "email" &&
        verificationMethod !== "mobile"
      ) {
        return res.status(400).json({
          message:
            "Invalid OTP verification method."
        });
      }

      const existingEmail = await User.findOne({
        email: cleanEmail
      });

      if (existingEmail) {
        return res.status(400).json({
          message:
            "An account already exists with this email."
        });
      }

      const existingMobile = await User.findOne({
        mobile: cleanMobile
      });

      if (existingMobile) {
        return res.status(400).json({
          message:
            "An account already exists with this mobile number."
        });
      }

      const otp = generateOtp();

      registrationOtps.set(
        `${cleanEmail}:${verificationMethod}`,
        {
          otp,
          name: name.trim(),
          address: address.trim(),
          state: state.trim(),
          district: district.trim(),
          pincode,
          email: cleanEmail,
          password,
          mobile: cleanMobile,
          verificationMethod,
          expiresAt: Date.now() + 10 * 60 * 1000
        }
      );

      if (verificationMethod === "email") {
        await sendEmailOtp(cleanEmail, otp);

        return res.status(200).json({
          message:
            "OTP sent to your email successfully."
        });
      }

      await sendMobileOtp(cleanMobile, otp);

      return res.status(200).json({
        message:
          "OTP sent to your mobile number successfully."
      });
    } catch (error) {
      console.error(
        "Send Registration OTP Error:",
        error
      );

      return res.status(500).json({
        message:
          "Unable to send OTP. Please check your email/SMS configuration.",
        error: error.message
      });
    }
  }
);

router.post(
  "/verify-registration-otp",
  async (req, res) => {
    try {
      const {
        name,
        address,
        state,
        district,
        pincode,
        email,
        password,
        confirmPassword,
        mobile,
        otp,
        verificationMethod
      } = req.body;

      const cleanEmail = email.trim().toLowerCase();
      const cleanMobile = mobile.trim();

      if (!otp) {
        return res.status(400).json({
          message: "Please enter OTP."
        });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({
          message:
            "Password and confirm password do not match."
        });
      }

      const otpKey =
        `${cleanEmail}:${verificationMethod}`;

      const pendingRegistration =
        registrationOtps.get(otpKey);

      if (!pendingRegistration) {
        return res.status(400).json({
          message:
            "OTP expired or registration session not found."
        });
      }

      if (
        Date.now() >
        pendingRegistration.expiresAt
      ) {
        registrationOtps.delete(otpKey);

        return res.status(400).json({
          message:
            "OTP has expired. Please request a new OTP."
        });
      }

      if (pendingRegistration.otp !== otp.trim()) {
        return res.status(400).json({
          message: "Invalid OTP."
        });
      }

      const existingEmail = await User.findOne({
        email: cleanEmail
      });

      if (existingEmail) {
        registrationOtps.delete(otpKey);

        return res.status(400).json({
          message:
            "An account already exists with this email."
        });
      }

      const existingMobile = await User.findOne({
        mobile: cleanMobile
      });

      if (existingMobile) {
        registrationOtps.delete(otpKey);

        return res.status(400).json({
          message:
            "An account already exists with this mobile number."
        });
      }

      const hashedPassword =
        await bcrypt.hash(password, 10);

      const user = new User({
        name: name.trim(),
        address: address.trim(),
        state: state.trim(),
        district: district.trim(),
        pincode,
        email: cleanEmail,
        password: hashedPassword,
        mobile: cleanMobile,
        isVerified: true,
        role: "user"
      });

      await user.save();

      registrationOtps.delete(otpKey);

      return res.status(201).json({
        message:
          "Registration completed successfully!",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      console.error(
        "Verify Registration OTP Error:",
        error
      );

      return res.status(500).json({
        message:
          "Error while creating account.",
        error: error.message
      });
    }
  }
);

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message:
          "Please enter email and password."
      });
    }

    const cleanEmail =
      email.trim().toLowerCase();

    const user = await User.findOne({
      email: cleanEmail
    });

    if (!user) {
      return res.status(401).json({
        message:
          "Invalid email or password."
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message:
          "Please verify your account first."
      });
    }

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatch) {
      return res.status(401).json({
        message:
          "Invalid email or password."
      });
    }

    const secret =
      process.env.JWT_SECRET ||
      "ai_trip_planner_secret_2026";

    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
        role: user.role || "user"
      },
      secret,
      {
        expiresIn: "7d"
      }
    );

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || "user"
      }
    });
  } catch (error) {
    console.error(
      "Login Error:",
      error
    );

    return res.status(500).json({
      message:
        "Error during login.",
      error: error.message
    });
  }
});

module.exports = router;