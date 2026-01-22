const mongoose = require('mongoose');
const Review = require('../models/Review'); // adjust path if needed
const dotenv = require('dotenv');

// Load environment variables from parent folder
dotenv.config({ path: '../.env' });

async function seedReviews() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    // Replace with actual IDs from your database
    const listingId = "6961f4cc225f1bafcdba4a68"; // Example: Flat in South Goa
    const userId = "6930a3c7caa23ae760031846";   // Example: Owner/User ID

    // Sample reviews
    const sampleReviews = [
      { listing: listingId, user: userId, rating: 5, comment: "Everything was perfect. Thanks!!" },
      { listing: listingId, user: userId, rating: 4, comment: "The place was good, the bedsheets could have been better. Good value for money." },
      { listing: listingId, user: userId, rating: 5, comment: "We loved the place, enjoyed the food. Anything we needed was available on call." },
      { listing: listingId, user: userId, rating: 5, comment: "Amazing place. Lovely host." },
      { listing: listingId, user: userId, rating: 5, comment: "Good one." },
      { listing: listingId, user: userId, rating: 4, comment: "Great experience overall. Smooth check-in and clean room." }
    ];

    // Insert reviews
    const inserted = await Review.insertMany(sampleReviews);
    console.log("✅ Sample reviews inserted:", inserted.map(r => r._id));

    // Disconnect
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  } catch (err) {
    console.error("❌ Error seeding reviews:", err.message);
    process.exit(1);
  }
}

// Run the seeder
seedReviews();7