const mongoose = require("mongoose");

const datasetHotelSchema = new mongoose.Schema(
  {
    property_id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    property_name: {
      type: String,
      required: true,
      trim: true,
    },

    property_type: {
      type: String,
      default: "",
      trim: true,
    },

    hotel_category: {
      type: String,
      default: "",
      trim: true,
    },

    hotel_star_rating: {
      type: Number,
      default: 0,
    },

    site_review_count: {
      type: Number,
      default: 0,
    },

    site_review_rating: {
      type: Number,
      default: 0,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    area: {
      type: String,
      default: "",
      trim: true,
    },

    locality: {
      type: String,
      default: "",
      trim: true,
    },

    latitude: {
      type: Number,
      default: null,
    },

    longitude: {
      type: Number,
      default: null,
    },

    hotel_facilities: {
      type: String,
      default: "",
    },

    room_type: {
      type: String,
      default: "",
    },

    room_count: {
      type: Number,
      default: 0,
    },

    room_area: {
      type: String,
      default: "",
    },

    room_facilities: {
      type: String,
      default: "",
    },

    point_of_interest: {
      type: String,
      default: "",
    },

    hotel_description: {
      type: String,
      default: "",
    },

    pageurl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "dataset_hotels",
  }
);

module.exports = mongoose.model("DatasetHotel", datasetHotelSchema);