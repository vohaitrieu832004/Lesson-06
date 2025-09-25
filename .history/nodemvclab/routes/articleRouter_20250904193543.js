// routes/articleRouter.js
const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

// GET api/articles -> Lấy tất cả articles
router.get("/api/articles", articleController.getArticles);

// GET api/articles/:id -> Lấy article theo ID
router.get("/api/articles/:id", articleController.getArticleById);

// POST api/articles -> Thêm article mới
router.post("/api/articles", articleController.createArticle);

// PUT api/articles/:id -> Cập nhật article theo ID
router.put("/api/articles/:id", articleController.updateArticle);

// DELETE api/articles/:id -> Xóa article theo ID
router.delete("/api/articles/:id", articleController.deleteArticle);

module.exports = router;
