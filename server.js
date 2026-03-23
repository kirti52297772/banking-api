const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const bankingRoutes = require('./routes/banking');

app.use('/api/auth', authRoutes);
app.use('/api/banking', bankingRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Start server
app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));