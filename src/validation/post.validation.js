const joi = require("joi");

const createPostSchema = joi.object({
  title: joi.string().required().min(2),
  content: joi.string().required().min(8),
});

const updatePostSchema = joi
  .object({
    title: joi.string().optional().min(2),
    content: joi.string().optional().min(8),
  })
  .or("title", "content");
module.exports = { createPostSchema, updatePostSchema };
