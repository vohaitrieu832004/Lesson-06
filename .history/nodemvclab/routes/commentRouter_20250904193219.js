// routes/commentRouter.js
const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");

// CRUD cho Comment
router.post("/", commentController.createComment);       // Create
router.get("/", commentController.getComments);          // Read all
router.get("/:id", commentController.getCommentById);    // Read one
router.put("/:id", commentController.updateComment);     // Update
router.delete("/:id", commentController.deleteComment);  // Delete

module.exports = router;
