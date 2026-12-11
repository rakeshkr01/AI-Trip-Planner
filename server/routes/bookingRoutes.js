
const express = require("express");
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const User = require("../models/User");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate(
        "userId",
        "name email mobile state district address"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings
    });
  } catch (error) {
    console.error("Get Bookings Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(id).populate(
      "userId",
      "name email mobile state district address"
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    console.error("Get Single Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
      error: error.message
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      userId,
      destination,
      category,
      amount,
      totalBudget,
      days,
      bookingDate,
      bookingTime,
      status,
      hotelId,
      hotelName,
      hotelCity,
      hotelState,
      roomType,
      checkIn,
      checkOut,
      guests,
      rooms,
      guestName,
      phone,
      email
    } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID"
      });
    }

    const userExists = await User.findById(userId);

    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const isHotelBooking =
      category === "Hotel" && hotelName && checkIn && checkOut;

    if (!isHotelBooking) {
      if (
        !destination ||
        !category ||
        amount === undefined ||
        totalBudget === undefined ||
        !days ||
        !bookingDate ||
        !bookingTime
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide all required booking details"
        });
      }
    } else {
      if (
        !hotelName ||
        !checkIn ||
        !checkOut ||
        !guests ||
        !rooms ||
        !guestName ||
        !phone ||
        !email
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide all hotel booking details"
        });
      }
    }

    const bookingReference = `BK-${Date.now()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const booking = new Booking({
      userId,
      destination: destination || hotelCity || hotelState || "Hotel",
      category: category || "Hotel",
      amount: amount || 0,
      totalBudget: totalBudget || 0,
      days: days || 1,
      bookingDate: bookingDate || checkIn || new Date(),
      bookingTime:
        bookingTime ||
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit"
        }),
      status: status || "Confirmed",
      bookingReference,
      hotelId: hotelId || "",
      hotelName: hotelName || "",
      hotelCity: hotelCity || "",
      hotelState: hotelState || "",
      roomType: roomType || "",
      checkIn: checkIn || null,
      checkOut: checkOut || null,
      guests: guests || 1,
      rooms: rooms || 1,
      guestName: guestName || "",
      phone: phone || "",
      email: email || ""
    });

    await booking.save();

    const populatedBooking = await Booking.findById(
      booking._id
    ).populate(
      "userId",
      "name email mobile state district address"
    );

    res.status(201).json({
      success: true,
      message: isHotelBooking
        ? "Hotel booking confirmed successfully"
        : "Booking added successfully",
      booking: populatedBooking
    });
  } catch (error) {
    console.error("Add Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to add booking",
      error: error.message
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const {
      userId,
      destination,
      category,
      amount,
      totalBudget,
      days,
      bookingDate,
      bookingTime,
      status,
      hotelId,
      hotelName,
      hotelCity,
      hotelState,
      roomType,
      checkIn,
      checkOut,
      guests,
      rooms,
      guestName,
      phone,
      email
    } = req.body;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (userId !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID"
        });
      }

      const userExists = await User.findById(userId);

      if (!userExists) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }
    }

    const updateData = {};

    if (userId !== undefined) updateData.userId = userId;
    if (destination !== undefined) updateData.destination = destination;
    if (category !== undefined) updateData.category = category;
    if (amount !== undefined) updateData.amount = amount;
    if (totalBudget !== undefined) updateData.totalBudget = totalBudget;
    if (days !== undefined) updateData.days = days;
    if (bookingDate !== undefined) updateData.bookingDate = bookingDate;
    if (bookingTime !== undefined) updateData.bookingTime = bookingTime;
    if (status !== undefined) updateData.status = status;

    if (hotelId !== undefined) updateData.hotelId = hotelId;
    if (hotelName !== undefined) updateData.hotelName = hotelName;
    if (hotelCity !== undefined) updateData.hotelCity = hotelCity;
    if (hotelState !== undefined) updateData.hotelState = hotelState;
    if (roomType !== undefined) updateData.roomType = roomType;
    if (checkIn !== undefined) updateData.checkIn = checkIn;
    if (checkOut !== undefined) updateData.checkOut = checkOut;
    if (guests !== undefined) updateData.guests = guests;
    if (rooms !== undefined) updateData.rooms = rooms;
    if (guestName !== undefined) updateData.guestName = guestName;
    if (phone !== undefined) updateData.phone = phone;
    if (email !== undefined) updateData.email = email;

    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      {
        $set: updateData
      },
      {
        new: true,
        runValidators: true
      }
    ).populate(
      "userId",
      "name email mobile state district address"
    );

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      booking: updatedBooking
    });
  } catch (error) {
    console.error("Update Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update booking",
      error: error.message
    });
  }
});

router.patch("/:id/cancel", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    const cancelledBooking = await Booking.findByIdAndUpdate(
      id,
      {
        $set: {
          status: "Cancelled"
        }
      },
      {
        new: true
      }
    ).populate(
      "userId",
      "name email mobile state district address"
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking: cancelledBooking
    });
  } catch (error) {
    console.error("Cancel Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
      error: error.message
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    await Booking.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully"
    });
  } catch (error) {
    console.error("Delete Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete booking",
      error: error.message
    });
  }
});

module.exports = router;

