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


router.get('/', getPlaces);                       
router.get('/favourites', getGuestFavourites);    
router.get('/search/:key', searchPlaces);         
router.get('/suggestions', searchSuggestions);    


router.post('/add-places', isLoggedIn, addPlace);
router.get('/user-places', isLoggedIn, userPlaces);
router.put('/update-place', isLoggedIn, updatePlace);


router.get('/:id', singlePlace);                  

module.exports = router;