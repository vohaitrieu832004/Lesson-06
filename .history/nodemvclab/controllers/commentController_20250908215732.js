// controllers/commentController.js
const Comment = require("../models/comment");
const Article = require("../models/article");

// GET /api/comments
// Lấy tất cả articles kèm comments
exports.getComments = async (req, res) => {
  try {
    const articles = await Article.find().populate("comments");
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch comments",
      error: error.message,
    });
  }
};

// GET /api/comments/:id
// Lấy 1 article theo ID kèm comments
exports.getCommentById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate("comments");
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch article with comments",
      error: error.message,
    });
  }
};

// POST /api/comments
// Tạo mới comment và gắn vào 1 Article
exports.createComment = async (req, res) => {
  try {
    const { body, article } = req.body;
    if (!body || !article) {
      return res
        .status(400)
        .json({ message: "Body and article are required" });
    }

    // Tạo comment mới
    const comment = new Comment({ body, article });
    const savedComment = await comment.save();

    // Gắn commentId vào Article (mảng comments)
    await Article.findByIdAndUpdate(article, {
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
exports.updateCommentsByArticle = async (req, res) => {
  try {
    const article = req.params.id;
    const { body } = req.body;

    if (!body) {
      return res.status(400).json({ message: "Body is required" });
    }

    // Cập nhật tất cả comments thuộc article này
    const result = await Comment.updateMany(
      { article: article },
      { $set: { body } },
      { runValidators: true }
    );

    if (result.modifiedCount === 0) {
      return res
        .status(404)
        .json({ message: "No comments found for this article" });
    }

    res.status(200).json({
      message: "Comments updated successfully",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update comments",
      error: error.message,
    });
  }
};

// DELETE /api/comments/:id
// Xoá tất cả comments theo article
exports.deleteCommentsByArticle = async (req, res) => {
  try {
    const article = req.params.id;

    // Xoá tất cả comment thuộc article này
    const deletedComments = await Comment.deleteMany({ article: article });

    if (deletedComments.deletedCount === 0) {
      return res
        .status(404)
        .json({ message: "No comments found for this article" });
    }

    // Reset mảng comments trong Article
    await Article.findByIdAndUpdate(article, { $set: { comments: [] } });

    res.status(200).json({
      message: "All comments for this article deleted successfully",
      deletedCount: deletedComments.deletedCount,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete comments",
      error: error.message,
    });
  }
};