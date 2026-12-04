
import { Router } from "express";
import { body, param, validationResult } from "express-validator";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { saveRating } from "./ratings.controller.js";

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

router.use(authenticate, authorize("user"));

router.put(
  "/:storeId",
  [
    param("storeId").isInt({ min: 1 }),
    body("rating").isInt({ min: 1, max: 5 })
      .withMessage("Rating must be a whole number between 1 and 5."),
    validate
  ],
  saveRating
);

export default router;
