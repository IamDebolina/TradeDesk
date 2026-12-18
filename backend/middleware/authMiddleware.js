const jwt = require("jsonwebtoken");
const { UserModel } = require("../models/UserModel");

const requireAuth = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }

  try {
    const { id } = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await UserModel.findById(id).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid session" });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

module.exports = { requireAuth };