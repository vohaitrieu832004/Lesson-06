// server.js
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load .env config
dotenv.config();

const app = express();

// Lấy PORT và MESSAGE từ .env
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.URL_MONGO || "mongodb://localhost:27017/";
const MESSAGE = process.env.MESSAGE || "Default message";

app.get('/', (req, res) => {
  res.send(MESSAGE);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
