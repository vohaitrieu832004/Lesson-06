// controllers/articleController.js
const Article = require("../models/article");
const Comment = require("../models/comments");

// Tạo bài viết mới
exports.createArticle = async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Lấy tất cả bài viết (populate comment nếu có)
exports.getArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate("comment");
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lấy 1 bài viết theo ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate("comment");
    if (!article) return res.status(404).json({ error: "Article not found" });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
