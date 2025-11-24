import express from "express";
import {
  register,
  login,
  logout,
  forgotPassword,
  verifyEmail,
  verifyForgotPassword,
  resendVerificationEmail,
  resendVerificationForgotPassword,
  resetPassword,
} from "../controllers/authController.js";

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/verify-email', verifyEmail);
router.post('/verify-forgot-password', verifyForgotPassword);
router.post('/resend-verification-email', resendVerificationEmail);
router.post('/resend-verification-forgot-password', resendVerificationForgotPassword);

export default router;
