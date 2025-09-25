// routes/articleRouter.js
const express = require("express");
const router = express.Router();

const ArticleController = require("../controllers/articleController");
const controller = new ArticleController(); // tạo instance

// Middleware giả lập (bạn có thể viết riêng giống codeValidation)
const errorHandler = require("../middleware/errorHandler");

// Khởi tạo dữ liệu nếu cần
(async () => {
  if (controller.init) {
    await controller.init();
  }
})();

// Routes
router.get("/", async (req, res, next) => {
  try {
    const result = await controller.getArticles();
    res.json(result);
  } catch (error) {
    next(new Error("Failed to fetch articles: " + error.message));
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const result = await controller.getArticleById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json(result);
  } catch (error) {
    next(new Error("Failed to fetch article: " + error.message));
  }
});

router.post("/", async (req, res, next) => {
  try {
    const result = await controller.createArticle(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(new Error("Failed to add article: " + error.message));
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const result = await controller.updateArticle(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(new Error("Failed to update article: " + error.message));
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const result = await controller.deleteArticle(req.params.id);
    res.json(result);
  } catch (error) {
    next(new Error("Failed to delete article: " + error.message));
  }
});

// Error handler
router.use(errorHandler);

module.exports = router;
