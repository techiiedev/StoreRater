
import { findStoreById, saveRating } from "./ratings.repository.js";

export const submitRating = async (userId, storeId, rating) => {
  const store = await findStoreById(storeId);

  if (!store) {
    const error = new Error("Store not found.");
    error.statusCode = 404;
    throw error;
  }

  await saveRating({ userId, storeId, rating });

  return {
    storeId: Number(storeId),
    rating,
    message: "Rating submitted or updated successfully."
  };
};
