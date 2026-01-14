const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js"); // 1. Review model import kar

// MongoDB URL
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// connect to MongoDB
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.log("MongoDB connection error:", err);
  }
}

// call the function
main();

// const initDb = async () => {
//     await Listing.deleteMany({});
//     await Listing.insertMany(initData.data);
//     console.log("data was saved");
// };

const initDB = async () => {
  await Listing.deleteMany({});
  await Review.deleteMany({});

  const cleanData = initData.data.map((obj) => ({
    // Ye line magic hai: Ye har object se sirf URL nikaal legi
    ...obj,
    // image: obj.image.url,
    owner: new mongoose.Types.ObjectId("69633995b87122cc5b3d32dc"),

    geometry: {
      type: "Point",
      coordinates: [77.209, 28.6139], // [longitude, latitude]
    },
  }));

  await Listing.insertMany(cleanData);
  console.log("data was initialized with owner");
};

initDB();
