const Review = require('../models/Review');

// Get all reviews for a listing
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ listing: req.params.listingId })
      .populate('user', 'name') // show user name
      .sort({ createdAt: -1 }); // newest first
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

// Create a new review
exports.createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = new Review({
      listing: req.params.listingId,
      user: req.user._id, // requires auth middleware
      rating,
      comment
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create review' });
  }
};