
import {
  getOwnerStores,
  getOwnerRatedUsers
} from "./owner.repository.js";

export const getDashboard = async (ownerId) => {
  const [stores, ratedUsers] = await Promise.all([
    getOwnerStores(ownerId),
    getOwnerRatedUsers(ownerId)
  ]);

  const result = stores.map((store) => ({
    ...store,
    ratings: ratedUsers
      .filter((user) => user.storeId === store.id)
      .map((user) => ({
        userId: user.userId,
        userName: user.userName,
        userEmail: user.userEmail,
        rating: user.rating,
        ratedAt: user.ratedAt,
        updatedAt: user.updatedAt
      }))
  }));

  return {
    totalStores: stores.length,
    totalRatings: stores.reduce(
      (sum, store) => sum + Number(store.totalRatings),
      0
    ),
    stores: result
  };
};
