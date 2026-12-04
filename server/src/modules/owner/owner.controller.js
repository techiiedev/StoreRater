
import { getDashboard } from "./owner.service.js";

export const dashboard = async (req, res, next) => {
  try {
    const data = await getDashboard(req.user.id);

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};
