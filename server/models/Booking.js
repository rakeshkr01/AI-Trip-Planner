
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    destination: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: [
        "Hotel",
        "Transport",
        "Food & Meals",
        "Historical Places",
        "Nature",
        "Adventure",
        "Culture",
        "Shopping",
        "Emergency & Miscellaneous"
      ],
      required: true
    },

    amount: {
      type: Number,
      required: true,
      default: 0
    },

    totalBudget: {
      type: Number,
      required: true,
      default: 0
    },

    days: {
      type: Number,
      required: true,
      default: 1
    },

    bookingDate: {
      type: Date,
      required: true
    },

    bookingTime: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Confirmed"
    },

    bookingReference: {
      type: String,
      required: true,
      unique: true
    },

    hotelId: {
      type: String,
      default: ""
    },

    hotelName: {
      type: String,
      default: ""
    },

    hotelCity: {
      type: String,
      default: ""
    },

    hotelState: {
      type: String,
      default: ""
    },

    roomType: {
      type: String,
      default: ""
    },

    checkIn: {
      type: Date,
      default: null
    },

    checkOut: {
      type: Date,
      default: null
    },

    guests: {
      type: Number,
      default: 1
    },

    rooms: {
      type: Number,
      default: 1
    },

    guestName: {
      type: String,
      default: ""
    },

    phone: {
      type: String,
      default: ""
    },

    email: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;

