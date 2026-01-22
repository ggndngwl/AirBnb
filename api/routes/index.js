const express = require('express');
const router = express.Router();
const cloudinary = require('cloudinary').v2;
const multer = require('multer');

// ✅ configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ multer (use a safe folder)
const upload = multer({ dest: 'uploads/' });

// Root test route
router.get('/', (req, res) => {
  res.status(200).json({
    greeting: 'Hello from airbnb-clone api',
  });
});

// ✅ upload photo using image url
router.post('/upload-by-link', async (req, res) => {
  try {
    const { link } = req.body;
    const result = await cloudinary.uploader.upload(link, {
      folder: 'Airbnb/Places',
    });
    res.json(result.secure_url);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// ✅ upload images from local device
router.post('/upload', upload.array('photos', 100), async (req, res) => {
  try {
    const imageArray = [];

    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: 'Airbnb/Places',
      });
      imageArray.push(result.secure_url);
    }

    res.status(200).json(imageArray);
  } catch (error) {
    console.error('Error: ', error);
    res.status(500).json({ error, message: 'Internal server error' });
  }
});

// ✅ mount sub-routes
router.use('/user', require('./user'));
router.use('/places', require('./places'));
router.use('/bookings', require('./booking'));
router.use('/reviews', require('./review')); 

module.exports = router;