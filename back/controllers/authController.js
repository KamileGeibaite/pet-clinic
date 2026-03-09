import argon2 from "argon2";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import { createUser, getUserByEmail, getUserById } from "../models/usersModel.js";

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};



const sendTokenCookie = (token, res) => {
  const cookieOptions = {
    expires: new Date(
      Date.now() + Number(process.env.JWT_COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000,
    ),
    httpOnly: true,
  };


  res.cookie("jwt", token, cookieOptions);
};


export const signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      throw new AppError("username, email and password are required", 400);
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      throw new AppError("User with this email already exists", 409);
    }


    const hash = await argon2.hash(password);

    const createdUser = await createUser({
      username,
      email,
      password: hash,
      role: "patient",
    });

    res.status(201).json({
      status: "success",
      data: createdUser,
    });
  } catch (err) {
    next(err);
  }
};





export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError("email and password are required", 400);
    }

    const user = await getUserByEmail(email);
    if (!user) throw new AppError("Invalid email or password", 401);

    const ok = await argon2.verify(user.password, password);
    if (!ok) throw new AppError("Invalid email or password", 401);

    const token = signToken(user.id);
    sendTokenCookie(token, res);

    res.status(200).json({
      status: "success",
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.jwt;
    if (!token) throw new AppError("You are not logged in! Please log in.", 401);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const currentUser = await getUserById(decoded.id);
    if (!currentUser) {
      throw new AppError("The user belonging to this token no longer exists", 401);
    }

    req.user = currentUser;
    next();
  } catch (err) {
    next(err);
  }
};

export const allowAccessTo = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user) throw new AppError("Not authenticated", 401);

      if (!roles.includes(req.user.role)) {
        throw new AppError("You do not have permissions to perform this action", 403);
      }
      next();
    } catch (err) {
      next(err);
    }
  };
};

export const me = (req, res) => {
  res.status(200).json({
    status: "success",
    data: req.user,
  });
};

export const logout = (req, res) => {
  return res.clearCookie("jwt").status(200).json({
    status: "success",
    message: "You are now logged out",
  });
};