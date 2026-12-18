const { signupUser, loginUser, verifyToken } = require("../services/authService");

const isProd = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: isProd,
  maxAge: 3 * 24 * 60 * 60 * 1000,
};

const signup = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const { token, user } = await signupUser({ email, username, password });
    res.cookie("token", token, cookieOptions);
    res.status(201).json({ success: true, message: "Signed up successfully", user });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const { token, user } = await loginUser({ email, password });
    res.cookie("token", token, cookieOptions);
    res.json({ success: true, message: "Logged in successfully", user });
  } catch (err) {
    next(err);
  }
};

const logout = (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: isProd });
  res.json({ success: true, message: "Logged out" });
};

const verify = async (req, res) => {
  try {
    const user = await verifyToken(req.cookies.token);
    if (!user) return res.json({ status: false });
    res.json({ status: true, user: user.username });
  } catch {
    res.json({ status: false });
  }
};

module.exports = { signup, login, logout, verify };