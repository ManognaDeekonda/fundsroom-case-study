import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import * as dashboardController from "../controllers/dashboard.controller";

const router = Router();

router.use(authenticate);

router.get("/", dashboardController.getDashboardStats);

export default router;