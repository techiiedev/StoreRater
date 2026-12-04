
import { listStores } from "./stores.service.js";

export const getStores = async (req, res, next) => {
  try {
    const result = await listStores(req.user.id, req.query);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};
