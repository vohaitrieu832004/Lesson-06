// routes/commentRouter.js
const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");

// =========================
// RESTful API cho Comments
// =========================

// @desc    Get all comments (with their article populated)
// @route   GET /api/comments
// @access  Public
router.get("/api/comments", async (req, res, next) => {
  try {
    const comments = await commentController.getComments();
    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(new Error("Failed to fetch comments: " + error.message));
  }
});

// @desc    Get single comment by ID (with article populated)
// @route   GET /api/comments/:id
// @access  Public
router.get("/api/comments/:id", async (req, res, next) => {
  try {
    const comment = await commentController.getCommentById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, error: "Comment not found" });
    }
    res.status(200).json({ success: true, data: comment });
  } catch (error) {
    next(new Error("Failed to fetch comment: " + error.message));
  }
});

// @desc    Create a new comment
// @route   POST /api/comments
// @access  Public
router.post("/api/comments", async (req, res, next) => {
  try {
    const comment = await commentController.createComment(req.body);
    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    next(new Error("Failed to create comment: " + error.message));
  }
});

// @desc    Update a comment
// @route   PUT /api/comments/:id
// @access  Public
router.put("/api/comments/:id", async (req, res, next) => {
  try {
    const updated = await commentController.updateComment(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: "Comment not found" });
    }
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(new Error("Failed to update comment: " + error.message));
  }
});

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Public
router.delete("/api/comments/:id", async (req, res, next) => {
  try {
    const deleted = await commentController.deleteComment(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Comment not found" });
    }
    res.status(200).json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    next(new Error("Failed to delete comment: " + error.message));
  }
});

module.exports = router;
