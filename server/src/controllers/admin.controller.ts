import {
  getDashboardStats,
  getAllUsers,
  toggleUserBlock,
} from "../services/admin.service";

export const dashboard = async (req: any, res: any) => {
  const stats = await getDashboardStats();
  res.json(stats);
};

export const listUsers = async (req: any, res: any) => {
  const users = await getAllUsers();
  res.json(users);
};

export const blockUser = async (req: any, res: any) => {
  const user = await toggleUserBlock(req.params.id);
  res.json({
    message: "User status updated",
    user,
  });
};
