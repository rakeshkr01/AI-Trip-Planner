const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
const DatasetHotel = require("./models/DatasetHotel");

const MONGO_URI = "mongodb://127.0.0.1:27017/AITripPlanner";
const CSV_FILE = "./data/hotels.csv";

async function importHotels() {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected");

    const hotels = [];

    fs.createReadStream(CSV_FILE)
      .pipe(
        csv({
          mapHeaders: ({ header }) => header.trim().replace(/^\uFEFF/, ""),
        })
      )
      .on("data", (row) => {
        hotels.push({
          property_id: String(row.property_id || "").trim(),
          property_name: String(row.property_name || "").trim(),
          property_type: String(row.property_type || "").trim(),
          hotel_category: String(row.hotel_category || "").trim(),
          hotel_star_rating: row.hotel_star_rating
            ? Number(row.hotel_star_rating)
            : 0,
          site_review_count: row.site_review_count
            ? Number(row.site_review_count)
            : 0,
          site_review_rating: row.site_review_rating
            ? Number(row.site_review_rating)
            : 0,
          city: String(row.city || "").trim(),
          state: String(row.state || "").trim(),
          address: String(row.address || "").trim(),
          area: String(row.area || "").trim(),
          locality: String(row.locality || "").trim(),
          latitude: row.latitude ? Number(row.latitude) : null,
          longitude: row.longitude ? Number(row.longitude) : null,
          hotel_facilities: String(row.hotel_facilities || ""),
          room_type: String(row.room_type || ""),
          room_count: row.room_count ? Number(row.room_count) : 0,
          room_area: String(row.room_area || ""),
          room_facilities: String(row.room_facilities || ""),
          point_of_interest: String(row.point_of_interest || ""),
          hotel_description: String(row.hotel_description || ""),
          pageurl: String(row.pageurl || ""),
        });
      })
      .on("end", async () => {
        try {
          console.log(`CSV records loaded: ${hotels.length}`);

          const invalidRecords = hotels.filter(
            (hotel) => !hotel.property_id || !hotel.property_name
          );

          console.log(`Invalid records: ${invalidRecords.length}`);

          if (invalidRecords.length > 0) {
            console.log("First invalid record:", invalidRecords[0]);
            await mongoose.connection.close();
            process.exit(1);
          }

          await DatasetHotel.deleteMany({});

          console.log("Old dataset records cleared");

          const result = await DatasetHotel.insertMany(hotels);

          console.log(`Hotels imported successfully: ${result.length}`);

          await mongoose.connection.close();

          console.log("MongoDB connection closed");
        } catch (error) {
          console.error("Import Error:", error);
          await mongoose.connection.close();
          process.exit(1);
        }
      })
      .on("error", async (error) => {
        console.error("CSV Error:", error);
        await mongoose.connection.close();
        process.exit(1);
      });
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
}

importHotels();