// models/article.js
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Tiêu đề bài viết là bắt buộc."],
      minglength: [5, "Tiêu đề bài viết phải có ít nhất 5 ký tự."],
      trim: true
    },
    date: {
      type: Date,
      default: Date.now,
      required: [true, "Ngày đăng bài là bắt buộc."],
    },
    text: {
      type: String,
      required: [true, "Nội dung bài viết là bắt buộc."],
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Article = mongoose.model("Article", articleSchema);
module.exports = Article;
