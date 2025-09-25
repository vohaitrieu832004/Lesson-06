// routes/commentRouter.js
const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");

// GET api/comments -> Lấy tất cả comments (kèm article)
router.get("/api/comments", commentController.getComments);

// GET api/comments/:id -> Lấy comment theo ID (kèm article)
router.get("/api/comments/:id", commentController.getCommentById);

// POST api/comments -> Thêm comment mới
router.post("/api/comments", commentController.createComment);

// PUT api/comments/:id -> Cập nhật comment theo ID
router.put("/api/comments/:id", commentController.updateComment);

// DELETE api/comments/:id -> Xóa comment theo ID
router.delete("/api/comments/:id", commentController.deleteComment);

module.exports = router;
