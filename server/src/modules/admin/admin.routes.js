
import { Router } from "express";
import { body, param, validationResult } from "express-validator";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import * as controller from "./admin.controller.js";

const router = Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: errors.array().map(({ path, msg }) => ({
        field: path,
        message: msg
      }))
    });
  }
  next();
};

const passwordRules = (field) =>
  body(field)
    .isLength({ min: 8, max: 16 })
    .matches(/[A-Z]/)
    .withMessage("Password must be 8–16 characters and include uppercase.")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must include a special character.");

router.use(authenticate, authorize("admin"));

router.get("/dashboard", controller.dashboard);

router.post(
  "/users",
  [
    body("name").trim().isLength({ min: 20, max: 60 }),
    body("email").trim().isEmail(),
    body("address").trim().isLength({ min: 1, max: 400 }),
    passwordRules("password"),
    body("role").isIn(["user", "admin", "store_owner"]),
    validate
  ],
  controller.createUser
);

router.get("/users", controller.listUsers);

router.get(
  "/users/:id",
  [param("id").isInt({ min: 1 }), validate],
  controller.userDetails
);

router.post(
  "/stores",
  [
    body("name").trim().isLength({ min: 1, max: 100 }),
    body("email").trim().isEmail(),
    body("address").trim().isLength({ min: 1, max: 400 }),
    body("ownerUserId").isInt({ min: 1 }),
    validate
  ],
  controller.createStore
);

router.get("/stores", controller.listStores);

export default router;

