
import {
  registerUser,
  loginUser,
  getCurrentUser,
  changePassword
} from "./auth.service.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 24 * 60 * 60 * 1000
};

const sendTokenCookie = (res, token) => {
  res.cookie("token", token, cookieOptions);
};

export const signup = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    sendTokenCookie(res, result.token);

    res.status(201).json({
      success: true,
      message: "Account created successfully.",
      data: { user: result.user }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    sendTokenCookie(res, result.token);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      data: { user: result.user }
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully."
  });
};

export const me = async (req, res, next) => {
  try {
    const user = await getCurrentUser(req.user.id);

    res.status(200).json({
      success: true,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};

export const updatePassword = async (req, res, next) => {
  try {
    await changePassword(
      req.user.id,
      req.body.currentPassword,
      req.body.newPassword
    );

    res.status(200).json({
      success: true,
      message: "Password updated successfully."
    });
  } catch (error) {
    next(error);
  }
};
