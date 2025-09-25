// models/comment.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    body: { type: String, required: true },
    date: { type: Date, default: Date.now },
    // liên kết ngược lại đến Article (nếu muốn biết comment thuộc bài nào)
    article: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Article",
    },
  },
  {
    timestamps: true,
  }
);

const Comment = mongoose.model("Comment", commentSchema);

module.exports = Comment;
