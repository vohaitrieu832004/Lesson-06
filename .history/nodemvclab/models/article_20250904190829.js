// models/article.js
const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    date: { type: Date, default: Date.now },
    text: { type: String, required: true },
    tags: [{ type: String }],
    // tham chiếu 1 comment duy nhất
    comment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },
  },
  {
    timestamps: true, // tự động thêm createdAt, updatedAt
  }
);

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
