import { Request, Response } from "express";
import { sendOtpService, verifyOtpService } from "../services/auth.service";
import User from "../models/user.model";




export const sendOtp = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    await sendOtpService(email);

    return res.json({ message: "OTP sent successfully" });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    
    const data = await verifyOtpService(email, otp);

    res.cookie("accessToken", data.accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.cookie("refreshToken", data.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.json({
      message: "Login successful",
      role: data.role,
    });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }

};



export const getMe = async (req: any, res: any) => {
  const user = await User.findById(req.user.id).select("-otp -refreshToken");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json(user);
};