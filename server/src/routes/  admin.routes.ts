import express from "express";
import { protect, authorize } from "../middleware/auth.middleware";
import {
  dashboard,
  listUsers,
  blockUser,
} from "../controllers/admin.controller";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  authorize("admin"),
  dashboard
);

router.get(
  "/users",
  protect,
  authorize("admin"),
  listUsers
);

router.put(
  "/users/:id/block",
  protect,
  authorize("admin"),
  blockUser
);

export default router;
