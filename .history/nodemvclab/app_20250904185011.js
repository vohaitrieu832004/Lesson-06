// server.js
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load .env config
dotenv.config();

const app = express();

// Lấy PORT và MESSAGE từ .env
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.URL_MONGO + process.env.DATABASE_NAME;

console.log("Mongo URI:", MONGO_URI);

//MongoDB connection check
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
  });

app.get('/', (req, res) => {
  res.send("Hello, Exxpress with .env PORT");
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
