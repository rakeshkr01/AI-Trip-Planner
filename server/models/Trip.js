const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    time: {
      type: String,
      required: true
    },
    activity: {
      type: String,
      required: true
    },
    type: {
      type: String,
      required: true
    }
  },
  {
    _id: false
  }
);

const dayPlanSchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    budget: {
      type: Number,
      required: true
    },
    activities: {
      type: [activitySchema],
      default: []
    }
  },
  {
    _id: false
  }
);

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    locationType: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    destination: {
      type: String,
      required: true
    },
    days: {
      type: Number,
      required: true
    },
    budget: {
      type: Number,
      required: true
    },
    interests: {
      type: [String],
      default: []
    },
    travelType: {
      type: String,
      enum: ["Solo", "Couple", "Family", "Friends"],
      required: true
    },
    travelPreference: {
      type: String,
      enum: ["Relaxed", "Balanced", "Adventure", "Luxury"],
      required: true
    },
    itinerary: {
      type: [dayPlanSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Trip = mongoose.model("Trip", tripSchema);

module.exports = Trip;
