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
      default: Date.now,
      required: [true, "Ngày comment là bắt buộc."],
    },
    // Liên kết comment với Article bằng articleId
    articleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Article",
      required: [true, "Comment phải thuộc về một bài viết."],
    },
  },
  {
    timestamps: true,
  }
);

const Comment = mongoose.model("Comment", commentSchema);
module.exports = Comment;
