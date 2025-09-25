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
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
  },
  {
    timestamps: true, // tự động thêm createdAt, updatedAt
  }
);

// Tạo model
const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
