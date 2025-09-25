// models/article.js
const mongoose = require('mongoose');

// Định nghĩa schema cho Article
const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    text: {
      type: String,
      required: true,
    },
    tags: [
      {
        type: String,
      },
    ],
    // chỉ 1 comment object, không phải mảng
    comment: {
      body: { type: String, required: true },
      date: { type: Date, default: Date.now },
    },
  },
  {
    timestamps: true, // tự động thêm createdAt, updatedAt
  }
);

// Tạo model
const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
