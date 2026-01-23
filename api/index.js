// index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173', // frontend URL
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// ✅ Routes
const userRoutes = require('./routes/user');
const placeRoutes = require('./routes/places');

app.use('/api/user', userRoutes);
app.use('/api/places', placeRoutes);

// ✅ Root route (homepage)
app.get('/', (req, res) => {
  res.send('🚀 Airbnb Clone API is running successfully!');
});

// ✅ Health check route
app.get('/ping', (req, res) => {
  res.json({ message: 'Server is alive' });
});

// ✅ Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});