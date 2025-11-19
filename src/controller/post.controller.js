const { PrismaClient } = require("@prisma/client");
const {
  createPostSchema,
  updatePostSchema,
} = require("../validation/post.validation");
const { sendResponse, NotFoundError } = require("../../utils/helperFunction");
const prisma = new PrismaClient();

const createPost = async (req, res, next) => {
  try {
    const { title, content } = await createPostSchema.validateAsync(req.body);
    const { userId } = req;
    const result = await prisma.post.create({
      data: {
        title,
        content,
        user: { connect: { id: userId } },
      },
    });
    return sendResponse(res, 200, "Post created Successfully", result);
  } catch (err) {
    if (err.isJoi) {
      err.statusCode = 400;
    }
    next(err);
  }
};

const getAllPosts = async (req, res, next) => {
  try {
    const userId = req.userId;
    const result = await prisma.post.findMany({
      where: {
        userId,
      },
    });
    return sendResponse(res, 200, "Post Fetched Successfully", result);
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const postId = req.params.id;
    if (!postId) throw new NotFoundError("postId not found");
    const result = await prisma.post.findUnique({
      where: { id: postId },
    });
    if (!result) {
      throw new NotFoundError("Post not found");
    }
    return sendResponse(res, 200, "Post Fetched Successfully", result);
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    if (!postId) throw new NotFoundError("postId not found");
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });
    if (!post) {
      throw new NotFoundError("Post not found");
    }
    const { title, content } = await updatePostSchema.validateAsync(req.body);
    const result = await prisma.post.update({
      where: {
        id: postId,
      },
      data: {
        title: title || undefined,
        content: content || undefined,
      },
    });
    return sendResponse(res, 200, "Post updated Successfully", result);
  } catch (err) {
    if (err.isJoi) {
      err.statusCode = 400;
    }
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    if (!postId) throw new NotFoundError("postId not found");
    await prisma.post.delete({
      where: { id: postId },
    });
    return sendResponse(res, 200, "Post Deleted Successfully");
  } catch (err) {
    next(err);
  }
};
module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
