import express from "express";
import { sendOtp, verifyOtp } from "../controllers/auth.controller";
import { protect } from "../middleware/auth.middleware";
import { getMe } from "../controllers/auth.controller";



const router = express.Router();

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

router.get("/me", protect, getMe);

export default router;
