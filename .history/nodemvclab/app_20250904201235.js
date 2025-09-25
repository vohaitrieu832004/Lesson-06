// app.js
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Routers
const articleRouter = require('./routes/articleRouter');
const commentRouter = require('./routes/commentRouter');

// Load .env config
dotenv.config();
const app = express();

// Middleware để parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection setup
mongoose.set('strictQuery', true);

const MONGO_URI = process.env.URL_MONGO + process.env.DATABASE_NAME;
console.log("Connecting to MongoDB at:", MONGO_URI);

// Đăng ký models để tránh lỗi populate
require('./models/article');
require('./models/comment');

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((error) => console.error('❌ MongoDB connection error:', error.message));

// ROUTES
app.use(articleRouter); // trong articleRouter.js đã có prefix /api/articles
app.use(commentRouter); // trong commentRouter.js đã có prefix /api/comments

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
