// controllers/commentController.js
const Comment = require("../models/comment");
const Article = require("../models/article");

// CREATE: Tạo comment mới và gắn vào 1 Article
exports.createComment = async (req, res) => {
  try {
    const { body, articleId } = req.body;

    const comment = new Comment({ body, article: articleId });
    await comment.save();

    // gắn comment vào article (chỉ 1 comment duy nhất)
    await Article.findByIdAndUpdate(articleId, { comment: comment._id });

    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// READ: Lấy tất cả comments
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find().populate("article");
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ: Lấy comment theo ID
exports.getCommentById = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate("article");
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    res.json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE: Cập nhật comment
exports.updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    res.json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE: Xóa comment
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    // nếu comment bị xóa thì bỏ luôn trong article
    await Article.updateOne({ comment: comment._id }, { $unset: { comment: "" } });

    res.json({ message: "Comment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
