const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  }
  try {
    req.user = jwt.verify(token, process.env.ACCESS);
  } catch {
    return res.status(401).json({ message: "Not authorized" });
  }
  try {
    const account = await User.findById(req.user._id).select("accountStatus");
    if (!account) {
      return res.status(401).json({ message: "Not authorized" });
    }
    if (account.accountStatus !== "active") {
      return res.status(403).json({ message: `Account is ${account.accountStatus}` });
    }
  } catch {
    return res.status(500).json({ message: "Problem checking account" });
  }
  next();
}

module.exports = { requireAuth };
