
import express from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Access granted!",
    userId: req.userId,
  });
});

export default router;
