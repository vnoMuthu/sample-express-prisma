const { format, transports, createLogger } = require("winston");
const { colorize, combine, json, printf, timestamp } = format;
const fs = require("fs");
const path = require("path");

const logFolder = path.join(__dirname, "../logs");
if (!fs.existsSync(logFolder)) {
  fs.mkdirSync(logFolder);
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const logFilePath = path.join(
  __dirname,
  `../logs/log-${months[new Date().getMonth()]}-${new Date().getFullYear()}`
);

// const logFormat = printf(({ level, message, timestamp, ...meta }) => {
//   return `${timestamp} - [${level}] - ${message} - ${
//     Object.keys(meta).length ? JSON.stringify(meta) : ""
//   }`;
// });

const logger = createLogger({
  level: "info",
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), json()),
  transports: [
    new transports.File({ filename: logFilePath }),
    new transports.Console(),
  ],
});

const logData = (data) => {
  data.timestamp = new Date();
  logger.info("info", data);
};

module.exports = logData;
