const express = require('express');
const router = express.Router();
const { getReviews, createReview } = require('../controllers/reviewController');
const { isLoggedIn } = require('../middlewares/user');

// Get all reviews for a listing
router.get('/:listingId', getReviews);

// Create a new review (requires login)
router.post('/:listingId', isLoggedIn, createReview);

module.exports = router;