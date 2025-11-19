const http = require("http");
const express = require("express");
const app = express();
const dotenv = require("dotenv");
const postRoute = require("./router/post.route");
const authRoute = require("./router/auth.route");
const { sendResponse } = require("../utils/helperFunction");
const loggerMiddleware = require("./middleware/logger.middleware");

dotenv.config();
app.use(express.json());
app.use(loggerMiddleware);
app.use("/api/post", postRoute);
app.use("/api/auth", authRoute);
console.log("DATABASE_URL:", process.env.DATABASE_URL);
app.use((err, req, res, next) => {
  console.error(" Error:", err);
  sendResponse(res, null, null, null, err);
});
const server = http.createServer(app);
server.listen(3000, () => {
  `server listened on port 3000 successfully`;
});
