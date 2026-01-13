const express = require('express');
const router = express.Router();
const { isLoggedIn } = require('../middlewares/user');

const {
  addPlace,
  getPlaces,
  updatePlace,
  singlePlace,
  userPlaces,
  searchPlaces,
  getGuestFavourites,
  searchSuggestions
} = require('../controllers/placeController');

// 🔹 Public routes
router.get('/', getPlaces);                       // All places or filtered by district
router.get('/favourites', getGuestFavourites);    // Popular stays (guestFavourite: true)
router.get('/search/:key', searchPlaces);         // Keyword search
router.get('/suggestions', searchSuggestions);    // Autocomplete suggestions

// 🔹 Auth-protected routes
router.post('/add-places', isLoggedIn, addPlace);
router.get('/user-places', isLoggedIn, userPlaces);
router.put('/update-place', isLoggedIn, updatePlace);

// ⚠️ IMPORTANT: keep this LAST so it doesn't override other routes
router.get('/:id', singlePlace);                  // Single listing by ID

module.exports = router;