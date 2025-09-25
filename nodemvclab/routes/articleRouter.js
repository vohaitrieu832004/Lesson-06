// routes/articleRouter.js
const express = require("express");
const articleController = require("../controllers/articleController");
const articleRouter = express.Router();

//Middleware
articleRouter.use(express.json());
articleRouter.use(express.urlencoded({ extended: true }));  

// Xử lý route gốc /api/articles
articleRouter
  .route("/")
  .get(articleController.getArticles)       // Lấy danh sách articles
  .post(articleController.createArticle)    // Tạo article mới
  .put((req, res) => {
    res
      .status(403)
      .json({ message: "PUT operation not supported on /api/articles" });
  })
  .delete(articleController.deleteArticle); // Xóa tất cả articles (nếu có hỗ trợ)

articleRouter
  .route("/:id")
  .get(articleController.getArticleById)    // Lấy article theo ID
  .post((req, res) => {
    res
      .status(403)
      .json({
        message: "POST operation not supported on /api/articles/" + req.params.id,
      });
  })
  .put(articleController.updateArticle)     // Cập nhật article theo ID
  .delete(articleController.deleteArticle); // Xóa article theo ID

module.exports = articleRouter;
