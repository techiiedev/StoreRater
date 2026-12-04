
import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.middleware.js";
import { getStores } from "./stores.controller.js";

const router = Router();

router.use(authenticate, authorize("user"));

router.get("/", getStores);

export default router;
