const { UnAuthorizedError } = require("../../utils/helperFunction");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const authenticationMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      throw new UnAuthorizedError("UNAUTHORIZED");
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!decodedToken) throw new UnAuthorizedError("UNAUTHORIZED");
    const user = await prisma.user.findUnique({
      where: {
        id: decodedToken.id,
      },
    });
    if (!user) throw new UnAuthorizedError("UNAUTHORIZED");
    req.userId = decodedToken.id;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = authenticationMiddleware;
