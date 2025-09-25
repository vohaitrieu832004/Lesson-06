// routes/commentRouter.js
const express = require("express");
const commentController = require("../controllers/commentController");
const commentRouter = express.Router();

// Middleware
commentRouter.use(express.json());
commentRouter.use(express.urlencoded({ extended: true }));

// Xử lý route gốc /api/comments
commentRouter
  .route("/")
  .get(commentController.getComments)        // Lấy danh sách comments (có article)
  .post(commentController.createComment)     // Tạo comment mới
  .put((req, res) => {
    res
      .status(403)
      .json({ message: "PUT operation not supported on /api/comments" });
  })
  .delete((req, res) => {
    res
      .status(403)
      .json({ message: "DELETE operation not supported on /api/comments" });
  });

// Xử lý route /api/comments/:id
commentRouter
  .route("/:id")
  .get(commentController.getCommentById)     // Lấy comment theo ID (có article)
  .post((req, res) => {
    res
      .status(403)
      .json({
        message: "POST operation not supported on /api/comments/" + req.params.id,
      });
  })
  .put(commentController.updateComment)      // Cập nhật comment theo ID
  .delete(commentController.deleteComment);  // Xóa comment theo ID

module.exports = commentRouter;
