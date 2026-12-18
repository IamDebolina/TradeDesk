const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../models/UserModel");

const createToken = (id) =>
  jwt.sign({ id }, process.env.TOKEN_KEY, { expiresIn: "3d" });

const signupUser = async ({ email, username, password }) => {
  const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const err = new Error("An account with this email already exists");
    err.statusCode = 409;
    throw err;
  }

  const user = await UserModel.create({ email, username, password });
  return {
    token: createToken(user._id),
    user: { username: user.username, email: user.email },
  };
};

const loginUser = async ({ email, password }) => {
  const user = await UserModel.findOne({ email: email.toLowerCase() });
  const isMatch = user && (await bcrypt.compare(password, user.password));

  if (!isMatch) {
    const err = new Error("Incorrect email or password");
    err.statusCode = 401;
    throw err;
  }

  return {
    token: createToken(user._id),
    user: { username: user.username, email: user.email },
  };
};

const verifyToken = async (token) => {
  if (!token) return null;
  const { id } = jwt.verify(token, process.env.TOKEN_KEY);
  return UserModel.findById(id).select("username email");
};

module.exports = { signupUser, loginUser, verifyToken };