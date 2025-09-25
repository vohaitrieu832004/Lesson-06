// routes/articleRouter.js
const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

// =========================
// RESTful API cho Articles
// =========================

// @desc    Get all articles
// @route   GET /api/articles
// @access  Public
router.get("/api/articles", async (req, res, next) => {
  try {
    const articles = await articleController.getArticles();
    res.status(200).json({
      success: true,
      count: articles.length,
      data: articles,
    });
  } catch (error) {
    next(new Error("Failed to fetch articles: " + error.message));
  }
});

// @desc    Get single article by ID
// @route   GET /api/articles/:id
// @access  Public
router.get("/api/articles/:id", async (req, res, next) => {
  try {
    const article = await articleController.getArticleById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, error: "Article not found" });
    }
    res.status(200).json({ success: true, data: article });
  } catch (error) {
    next(new Error("Failed to fetch article: " + error.message));
  }
});

// @desc    Create a new article
// @route   POST /api/articles
// @access  Public
router.post("/api/articles", async (req, res, next) => {
  try {
    const article = await articleController.createArticle(req.body);
    res.status(201).json({ success: true, data: article });
  } catch (error) {
    next(new Error("Failed to create article: " + error.message));
  }
});

// @desc    Update an article
// @route   PUT /api/articles/:id
// @access  Public
router.put("/api/articles/:id", async (req, res, next) => {
  try {
    const updated = await articleController.updateArticle(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: "Article not found" });
    }
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(new Error("Failed to update article: " + error.message));
  }
});

// @desc    Delete an article
// @route   DELETE /api/articles/:id
// @access  Public
router.delete("/api/articles/:id", async (req, res, next) => {
  try {
    const deleted = await articleController.deleteArticle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Article not found" });
    }
    res.status(200).json({ success: true, message: "Article deleted successfully" });
  } catch (error) {
    next(new Error("Failed to delete article: " + error.message));
  }
});

module.exports = router;
