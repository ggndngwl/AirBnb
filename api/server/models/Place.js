const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // reference to user
    title: { type: String, required: true },
    address: { type: String, required: true },
    images: [{ type: String }], // array of image URLs
    description: { type: String },
    perks: [{ type: String }], // e.g. WiFi, AC, Pool
    extraInfo: { type: String }, // additional notes
    maxGuests: { type: Number },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    guestFavourite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Place", placeSchema);