const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// RESTful API
router.get("/api/articles", articleController.getArticles);
router.get("/api/articles/:id", articleController.getArticleById);
router.post("/api/articles", articleController.createArticle);
router.put("/api/articles/:id", articleController.updateArticle);
router.delete("/api/articles/:id", articleController.deleteArticle);

module.exports = router;
