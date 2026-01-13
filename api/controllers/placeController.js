const Place = require("../models/Place");

// ➡️ Add a new place
exports.addPlace = async (req, res) => {
  try {
    const userData = req.user;
    const {
      title,
      address,
      addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
      district,
      guestFavourite = false
    } = req.body;

    const place = await Place.create({
      owner: userData.id,
      title,
      address,
      images: addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
      district,
      guestFavourite
    });

    res.status(201).json(place);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Get places owned by logged-in user
exports.userPlaces = async (req, res) => {
  try {
    const userData = req.user;
    const id = userData.id;
    const places = await Place.find({ owner: id });
    res.status(200).json(places);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Update a place
exports.updatePlace = async (req, res) => {
  try {
    const userData = req.user;
    const userId = userData.id;
    const {
      id,
      title,
      address,
      addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
      district,
      guestFavourite
    } = req.body;

    const place = await Place.findById(id);
    if (!place) return res.status(404).json({ message: "Place not found" });

    if (userId === place.owner.toString()) {
      place.set({
        title,
        address,
        images: addedPhotos,
        description,
        perks,
        extraInfo,
        maxGuests,
        price,
        district,
        ...(typeof guestFavourite !== "undefined" && { guestFavourite })
      });
      await place.save();
      res.status(200).json(place);
    } else {
      res.status(403).json({ message: "Not authorized to update this place" });
    }
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Get all places OR filter by district
exports.getPlaces = async (req, res) => {
  try {
    const { district, limit } = req.query;
    const query = {};

    // ✅ Match district case-insensitively
    if (district) {
      query.district = { $regex: district, $options: "i" };
    }

    // ✅ Build query
    let placesQuery = Place.find(query).sort({ createdAt: -1 });

    // ✅ Apply limit only if explicitly passed
    if (Number(limit) > 0) {
      placesQuery = placesQuery.limit(Number(limit));
    }

    const places = await placesQuery;
    res.status(200).json(places);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Get single place by ID
exports.singlePlace = async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findById(id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.status(200).json(place);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Search places (keyword search)
exports.searchPlaces = async (req, res) => {
  try {
    const searchword = req.params.key;
    if (!searchword) {
      const places = await Place.find();
      return res.status(200).json(places);
    }
    const searchMatches = await Place.find({
      $or: [
        { address: { $regex: searchword, $options: "i" } },
        { title: { $regex: searchword, $options: "i" } },
        { description: { $regex: searchword, $options: "i" } },
        { district: { $regex: searchword, $options: "i" } }
      ]
    });
    res.status(200).json(searchMatches);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Autocomplete suggestions for search bar
exports.searchSuggestions = async (req, res) => {
  try {
    const q = req.query.q;
    if (!q || q.trim().length < 1) {
      return res.json([]);
    }

    // Match anywhere in district or address
    const matches = await Place.find({
      $or: [
        { address: { $regex: q, $options: "i" } },
        { district: { $regex: q, $options: "i" } }
      ]
    }).distinct("district");

    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// ➡️ Guest favourites
exports.getGuestFavourites = async (req, res) => {
  try {
    const { limit } = req.query;
    const safeLimit = Number(limit) > 0 ? Number(limit) : 10;
    const places = await Place.find({ guestFavourite: true })
      .limit(safeLimit)
      .sort({ createdAt: -1 });
    res.status(200).json(places);
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};