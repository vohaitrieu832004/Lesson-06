// controllers/commentController.js
const Comment = require("../models/comment");
const Article = require("../models/article");

// GET /api/comments
// Lấy tất cả comments và article liên quan
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find().populate("article");
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch comments",
      error: error.message,
    });
  }
};

// GET /api/comments/:id
// Lấy 1 comment theo ID và article liên quan
exports.getCommentById = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate("article");
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch comment",
      error: error.message,
    });
  }
};

// POST /api/comments
// Tạo mới comment và gắn vào 1 Article
exports.createComment = async (req, res) => {
  try {
    const { body, articleId } = req.body;
    if (!body || !articleId) {
      return res
        .status(400)
        .json({ message: "Body and articleId are required" });
    }

    // Tạo comment mới
    const comment = new Comment({ body, article: articleId });
    const savedComment = await comment.save();

    // Gắn commentId vào Article (dưới dạng mảng)
    await Article.findByIdAndUpdate(articleId, {
      $push: { comments: savedComment._id },
    });

    res.status(201).json(savedComment);
  } catch (error) {
    res.status(400).json({
      message: "Failed to create comment",
      error: error.message,
    });
  }
};

// PUT /api/comments/:id
// Cập nhật comment
exports.updateComment = async (req, res) => {
  try {
    const updatedComment = await Comment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json(updatedComment);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update comment",
      error: error.message,
    });
  }
};

// DELETE /api/comments/:id
// Xoá comment và bỏ reference trong Article
exports.deleteComment = async (req, res) => {
  try {
    const deletedComment = await Comment.findByIdAndDelete(req.params.id);
    if (!deletedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // Xoá reference trong Article (pull từ mảng comments)
    await Article.updateOne(
      { comments: deletedComment._id },
      { $pull: { comments: deletedComment._id } }
    );

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete comment",
      error: error.message,
    });
  }
};
