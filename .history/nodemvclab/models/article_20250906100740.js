// models/article.js
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Tiêu đề bài viết là bắt buộc."],
      trim: true,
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
    // Comments là mảng tham chiếu tới Comment model
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
        required: [true, "Mỗi bài viết phải có ít nhất một comment hợp lệ."],
      },
    ],
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Article = mongoose.model("Article", articleSchema);
module.exports = Article;
