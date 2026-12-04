
import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { dashboard } from "./owner.controller.js";

const router = Router();

router.use(authenticate, authorize("store_owner"));

router.get("/dashboard", dashboard);

export default router;
