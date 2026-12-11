require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const email = "admin@aitripplanner.com";
    const password = "Admin@123";

    // Check existing account
    const existingAdmin = await User.findOne({ email });

    const hashedPassword = await bcrypt.hash(password, 10);

    if (existingAdmin) {
      // Update existing account as admin
      existingAdmin.name = "Administrator";
      existingAdmin.password = hashedPassword;
      existingAdmin.role = "admin";
      existingAdmin.isVerified = true;

      // Required fields from User model
      existingAdmin.address = "AI Trip Planner Admin";
      existingAdmin.state = "Jharkhand";
      existingAdmin.district = "Ranchi";
      existingAdmin.pincode = "834001";
      existingAdmin.mobile = "9999999999";

      await existingAdmin.save();

      console.log("================================");
      console.log("Existing admin updated successfully!");
      console.log("Email:", email);
      console.log("Password:", password);
      console.log("Role:", existingAdmin.role);
      console.log("================================");

      await mongoose.disconnect();
      return;
    }

    // Create new admin
    const admin = new User({
      name: "Administrator",
      email: email,
      password: hashedPassword,

      // Required User fields
      address: "AI Trip Planner Admin",
      state: "Jharkhand",
      district: "Ranchi",
      pincode: "834001",
      mobile: "9999999999",

      role: "admin",
      isVerified: true,
    });

    await admin.save();

    console.log("================================");
    console.log("Admin created successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Role:", admin.role);
    console.log("================================");

    await mongoose.disconnect();

  } catch (error) {
    console.error("Create Admin Error:", error);

    await mongoose.disconnect();

    process.exit(1);
  }
};

createAdmin();