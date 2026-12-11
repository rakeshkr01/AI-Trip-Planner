const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Booking = require("../models/Booking");

const router = express.Router();



const verifyAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Authorization token is required.",
      });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid authorization format.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Admin token is missing.",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is missing in .env file.",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Token role check
    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required.",
      });
    }

    // Admin database check
    const admin = await User.findOne({
      _id: decoded.id,
      role: "admin",
    });

    if (!admin) {
      return res.status(403).json({
        message: "Admin account not found.",
      });
    }

    req.admin = admin;

    next();

  } catch (error) {
    console.error(
      "Admin Verification Error:",
      error
    );

    return res.status(401).json({
      message: "Invalid or expired admin token.",
    });
  }
};


/* =========================================
   ADMIN LOGIN
   POST /api/admin/login
========================================= */

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const cleanEmail = email
      .trim()
      .toLowerCase();

    // Only admin account
    const admin = await User.findOne({
      email: cleanEmail,
      role: "admin",
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid admin email or password.",
      });
    }

    // Compare password
    const passwordMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid admin email or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is missing in .env file.",
      });
    }

    // Create JWT
    const token = jwt.sign(
      {
        id: admin._id.toString(),
        email: admin.email,
        role: "admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      message: "Admin login successful!",
      token: token,

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });

  } catch (error) {
    console.error(
      "Admin Login Error:",
      error
    );

    return res.status(500).json({
      message: "Server error during admin login.",
    });
  }
});


/* =========================================
   ADMIN DASHBOARD
   GET /api/admin/dashboard
========================================= */

router.get(
  "/dashboard",
  verifyAdmin,
  async (req, res) => {
    try {

      // All normal users
      const users = await User.find(
        {
          role: {
            $ne: "admin",
          },
        },
        {
          password: 0,
          __v: 0,
        }
      ).sort({
        createdAt: -1,
      });


      // Bookings
      const bookings = await Booking.find({})
        .populate(
          "userId",
          "name email"
        )
        .sort({
          createdAt: -1,
        })
        .limit(20);


      // Statistics
      const totalUsers =
        await User.countDocuments({
          role: {
            $ne: "admin",
          },
        });


      const totalAdmins =
        await User.countDocuments({
          role: "admin",
        });


      const totalBookings =
        await Booking.countDocuments({});


      const confirmedBookings =
        await Booking.countDocuments({
          status: "Confirmed",
        });


      const cancelledBookings =
        await Booking.countDocuments({
          status: "Cancelled",
        });


      return res.status(200).json({
        stats: {
          totalUsers,
          totalAdmins,
          totalBookings,
          confirmedBookings,
          cancelledBookings,
        },

        users,

        bookings,
      });

    } catch (error) {

      console.error(
        "Admin Dashboard Error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to load admin dashboard.",
      });
    }
  }
);


/* =========================================
   ADMIN PROFILE
   GET /api/admin/profile
========================================= */

router.get(
  "/profile",
  verifyAdmin,
  async (req, res) => {
    try {

      return res.status(200).json({
        admin: {
          id: req.admin._id,
          name: req.admin.name,
          email: req.admin.email,
          role: req.admin.role,
        },
      });

    } catch (error) {

      console.error(
        "Admin Profile Error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to load admin profile.",
      });
    }
  }
);


module.exports = router;