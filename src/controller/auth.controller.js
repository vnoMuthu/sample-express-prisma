const { PrismaClient } = require("@prisma/client");
const {
  sendResponse,
  BadRequestError,
  NotFoundError,
} = require("../../utils/helperFunction");
const { signupSchema, loginSchema } = require("../validation/auth.validation");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");

const signUp = async (req, res, next) => {
  try {
    const { username, password, phone } = await signupSchema.validateAsync(
      req.body
    );
    const encryptedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        username,
        password: encryptedPassword,
        phone,
      },
    });
    const result = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return sendResponse(res, 200, "user signed up successfully", result);
  } catch (err) {
    if (err.isJoi) {
      err.statusCode = 400; // Bad Request
    }
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { login, password } = await loginSchema.validateAsync(req.body);
    console.log(login, password, "<<<<<<<< login credentials");
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ username: login }, { phone: login }],
      },
    });
    if (!user) {
      throw new NotFoundError("user not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new BadRequestError("username or password is wrong");
    }
    const result = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return sendResponse(res, 200, "user login successfully", result);
  } catch (err) {
    if (err.isJoi) {
      err.statusCode = 400; // Bad Request
    }
    next(err);
  }
};
module.exports = { signUp, login };
