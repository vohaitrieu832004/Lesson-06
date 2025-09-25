// routes/articleRouter.js
const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

// CRUD cho Article
router.post("/", articleController.createArticle);       // Create
router.get("/", articleController.getArticles);          // Read all
router.get("/:id", articleController.getArticleById);    // Read one
router.put("/:id", articleController.updateArticle);     // Update
router.delete("/:id", articleController.deleteArticle);  // Delete

module.exports = router;
