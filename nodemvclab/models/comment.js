// models/comment.js
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    body: {
      type: String,
      required: [true, "Nội dung comment là bắt buộc."],
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now
    },
    // Liên kết comment với Article bằng articleId
    article: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Article"
    },
  },
  {
    timestamps: true,
  }
);

const Comment = mongoose.model("Comment", commentSchema);
module.exports = Comment;
