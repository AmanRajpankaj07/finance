import User from "../models/user.model";

export const getDashboardStats = async () => {
  const totalUsers = await User.countDocuments();

  const blockedUsers = await User.countDocuments({
    isBlocked: true,
  });

  return {
    totalUsers,
    blockedUsers,
  };
};

export const getAllUsers = async () => {
  return await User.find().select("-otp -refreshToken");
};

export const toggleUserBlock = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) throw new Error("User not found");

  user.isBlocked = !user.isBlocked;
  await user.save();

  return user;
};
