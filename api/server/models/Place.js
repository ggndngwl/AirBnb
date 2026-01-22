const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, 
    title: { type: String, required: true },
    address: { type: String, required: true },
    images: [{ type: String }], 
    description: { type: String },
    perks: [{ type: String }], 
    extraInfo: { type: String }, 
    maxGuests: { type: Number },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    guestFavourite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Place", placeSchema);