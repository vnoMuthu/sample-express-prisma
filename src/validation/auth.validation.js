const joi = require("joi");

const signupSchema = joi.object({
  username: joi.string().required().min(4).max(12),
  password: joi.string().required().min(6).max(8),
  phone: joi.string().required().min(10).max(10),
});
const loginSchema = joi.object({
  login: joi.string().required(), // username or phone
  password: joi.string().required(),
});
module.exports = {
  signupSchema,
  loginSchema,
};
