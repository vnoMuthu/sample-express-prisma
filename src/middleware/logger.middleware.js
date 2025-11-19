const { v4: uuid } = require("uuid");
const logData = require("../../utils/logger");
function loggerMiddleware(req, res, next) {
  const startTime = Date.now();
  const { method, ip } = req;
  const userAgent = req.get("user-agent") || uuid();

  res.on("finish", () => {
    const endtime = Date.now();
    const responseTime = `${endtime - startTime} ms`;
    const { statusCode, statusMessage } = res;
    const contentLength = res.get("content-length");

    logData({
      method,
      path: req.originalUrl,
      body: req.body || null,
      statusCode,
      statusMessage,
      responseTime,
      contentLength,
      userAgent,
      ip,
    });
  });
  next();
}

module.exports = loggerMiddleware;
