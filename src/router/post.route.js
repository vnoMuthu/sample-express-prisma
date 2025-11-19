const express = require("express");
const authenticationMiddleware = require("../middleware/auth.middleware");
const {
  createPost,
  updatePost,
  getAllPosts,
  getPostById,
  deletePost,
} = require("../controller/post.controller");
const router = express.Router();

router.use(authenticationMiddleware);

router.post("/", createPost);
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

module.exports = router;
