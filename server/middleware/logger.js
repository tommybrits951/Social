const fs = require("fs");
const fsPromises = require("fs/promises");
const path = require("path");
const { format } = require("date-fns");
const jwt = require("jsonwebtoken");

async function logger(req, res, next) {
  try {
    const bearer = req.headers.authorization;
    const token = bearer.split(" ")[1];
    const decoded = jwt.decode(token, process.env.ACCESS);
    let email;
    if (decoded) {
      email = decoded.email;
    } else {
      email = "invalid";
    }
    await logItem(`${req.method}\t${req.url}\t${req.headers.origin}\t${req.hostname}\t${email}`, "reqLog.log")
    next()
  } catch (err) {
    console.log(err)
  }
}

async function logItem(message, fileName) {
 const dateTime = format(new Date(), "MM-dd-yyyy\tHH:mm:ss")
 const logItem = `${dateTime}\t${message}`
 try {
    if (!fs.existsSync(path.join(__dirname, "..", "logs"))) {
       await fsPromises.mkdir(path.join(__dirname, "..", "logs"))
    }
    await fsPromises.appendFile(path.join(__dirname, "..", "logs", fileName), logItem)
 } catch (err) {
    console.log(err)
 }
}
module.exports = {
    logItem,
    logger
}