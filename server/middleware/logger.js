const fsPromises = require("fs/promises");
const path = require("path");
const { format } = require("date-fns");
const jwt = require("jsonwebtoken");

function verifiedEmail(authorization) {
  try {
    const token = authorization.split(" ")[1];
    return jwt.verify(token, process.env.ACCESS).email;
  } catch {
    return "invalid";
  }
}

function singleLine(value) {
  return String(value).replace(/[\t\r\n]+/g, " ");
}

async function logger(req, res, next) {
  const fields = [
    req.method,
    req.url,
    req.headers.origin,
    req.hostname,
    verifiedEmail(req.headers.authorization),
  ];
  await logItem(fields.map(singleLine).join("\t"), "reqLog.log");
  next();
}

async function logItem(message, fileName) {
  const dateTime = format(new Date(), "MM-dd-yyyy\tHH:mm:ss");
  const directory = path.join(__dirname, "..", "logs");
  try {
    await fsPromises.mkdir(directory, { recursive: true });
    await fsPromises.appendFile(path.join(directory, fileName), `${dateTime}\t${message}\n`);
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  logItem,
  logger,
};
