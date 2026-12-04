
import { submitRating } from "./ratings.service.js";

export const saveRating = async (req, res, next) => {
  try {
    const result = await submitRating(
      req.user.id,
      req.params.storeId,
      Number(req.body.rating)
    );

    res.status(200).json({
      success: true,
      message: result.message,
      data: {
        storeId: result.storeId,
        rating: result.rating
      }
    });
  } catch (error) {
    next(error);
  }
};
