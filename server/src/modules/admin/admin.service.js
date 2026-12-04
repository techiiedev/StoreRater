
import bcrypt from "bcrypt";
import { env } from "../../config/env.js";
import {
  getDashboardStats,
  findAdminUserByEmail,
  insertAdminUser,
  findStoreOwner,
  insertStore,
  getUsers,
  getUserDetails,
  getStores
} from "./admin.repository.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const pagination = (query) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(query.limit, 10) || 10)
  );
  return { page, limit, offset: (page - 1) * limit };
};

export const dashboard = () => getDashboardStats();

export const createUser = async (data) => {
  if (await findAdminUserByEmail(data.email)) {
    throw createError("Email is already registered.", 409);
  }

  const passwordHash = await bcrypt.hash(
    data.password,
    env.BCRYPT_SALT_ROUNDS
  );

  const id = await insertAdminUser({
    ...data,
    passwordHash
  });

  return getUserDetails(id);
};

export const createStore = async (data) => {
  const owner = await findStoreOwner(data.ownerUserId);

  if (!owner) {
    throw createError(
      "Selected owner does not exist or is not a store owner.",
      400
    );
  }

  const id = await insertStore(data);
  return { id, ...data };
};

export const listUsers = async (query) => {
  const pageData = pagination(query);
  const result = await getUsers({
    ...query,
    ...pageData
  });

  return {
    ...result,
    page: pageData.page,
    limit: pageData.limit,
    totalPages: Math.ceil(result.total / pageData.limit)
  };
};

export const userDetails = async (id) => {
  const user = await getUserDetails(id);
  if (!user) throw createError("User not found.", 404);
  return user;
};

export const listStores = async (query) => {
  const pageData = pagination(query);
  const result = await getStores({
    ...query,
    ...pageData
  });

  return {
    ...result,
    page: pageData.page,
    limit: pageData.limit,
    totalPages: Math.ceil(result.total / pageData.limit)
  };
};
