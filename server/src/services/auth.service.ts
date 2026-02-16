import User from "../models/user.model";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken";
import { sendEmail } from "../utils/sendEmail";

// ================= SEND OTP =================

export const sendOtpService = async (email: string) => {
  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  // If user is currently blocked
  if (user.otpBlockedUntil && user.otpBlockedUntil > new Date()) {
    throw new Error("Too many attempts. Try again later.");
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min
  user.otpAttempts = 0;
  user.otpBlockedUntil = null;

  await user.save();

  await sendEmail(
    email,
    "Your OTP Code",
    otp
  );

  console.log("OTP:", otp);

  return true;
};

// ================= VERIFY OTP =================

export const verifyOtpService = async (email: string, otp: string) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  // 🔐 Check if blocked
  if (user.otpBlockedUntil && user.otpBlockedUntil > new Date()) {
    throw new Error("Too many attempts. Try again later.");
  }

  // ⏳ Check expiry
  if (!user.otp || !user.otpExpiry || user.otpExpiry < new Date()) {
    throw new Error("OTP expired");
  }

  // ❌ Wrong OTP
  if (user.otp !== otp) {
    user.otpAttempts = (user.otpAttempts || 0) + 1;

    if (user.otpAttempts >= 5) {
      user.otpBlockedUntil = new Date(Date.now() + 10 * 60 * 1000); // 10 min block
    }

    await user.save();
    throw new Error("Invalid OTP");
  }

  // ✅ Correct OTP
  user.isVerified = true;
  user.otp = null;
  user.otpExpiry = null;
  user.otpAttempts = 0;
  user.otpBlockedUntil = null;

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;

  await user.save();

  return {
    accessToken,
    refreshToken,
    role: user.role,
  };
};
