import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import * as challanController from "../controllers/challan.controller";

const router = Router();

router.use(authenticate);

router.post("/", challanController.createChallan);
router.get("/", challanController.getAllChallans);
router.get("/:id", challanController.getChallanById);
router.patch("/:id/cancel", challanController.cancelChallan);
export default router;