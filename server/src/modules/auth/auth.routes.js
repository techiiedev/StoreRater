
import { Router } from "express";
import { body, validationResult } from "express-validator";
import {
  signup,
  login,
  logout,
  me,
  updatePassword
} from "./auth.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";

const router = Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg
      }))
    });
  }

  next();
};

const passwordRules = (field) =>
  body(field)
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must contain 8–16 characters.")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter.")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must contain at least one special character.");

router.post(
  "/signup",
  [
    body("name").trim().isLength({ min: 20, max: 60 }),
    body("email").trim().isEmail().withMessage("Enter a valid email."),
    body("address").trim().isLength({ min: 1, max: 400 }),
    passwordRules("password"),
    validate
  ],
  signup
);

router.post(
  "/login",
  [
    body("email").trim().isEmail(),
    body("password").notEmpty(),
    validate
  ],
  login
);

router.post("/logout", logout);

router.get("/me", authenticate, me);

router.patch(
  "/password",
  authenticate,
  [
    body("currentPassword").notEmpty(),
    passwordRules("newPassword"),
    validate
  ],
  updatePassword
);

export default router;
