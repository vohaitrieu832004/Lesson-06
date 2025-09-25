// server.js
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const articleRouter = require('./routes/articleRouter');

// Load .env config
dotenv.config();
const app = express();

//Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//MongoDB connnection setup
mongoose.set('strictQuery', true);

// Lấy PORT và MESSAGE từ .env
const MONGO_URI = process.env.URL_MONGO + process.env.DATABASE_NAME;

console.log("Connecting to MongoDB at:", MONGO_URI);

//MongoDB connection check
mongoose
  .connect(MONGO_URI,{useNewUrlParser: true, useUnifiedTopology: true})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
  });

  //ROUTES
app.use("/api/articles", articleRouter);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
