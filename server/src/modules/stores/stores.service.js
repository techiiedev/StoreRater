
import { getStores } from "./stores.repository.js";

export const listStores = async (userId, query) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(query.limit, 10) || 10)
  );

  const result = await getStores({
    userId,
    name: query.name?.trim(),
    address: query.address?.trim(),
    sortBy: query.sortBy,
    order: query.order,
    limit,
    offset: (page - 1) * limit
  });

  return {
    ...result,
    page,
    limit,
    totalPages: Math.ceil(result.total / limit)
  };
};
