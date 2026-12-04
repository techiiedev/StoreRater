
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import {
  findUserByEmail,
  findUserById,
  createUser,
  updateUserPassword
} from "./auth.repository.js";

const createToken = (user) =>
  jwt.sign(
    { sub: String(user.id), role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

export const registerUser = async (data) => {
  const existing = await findUserByEmail(data.email);

  if (existing) {
    const error = new Error("Email is already registered.");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(
    data.password,
    env.BCRYPT_SALT_ROUNDS
  );

  const id = await createUser({
    ...data,
    passwordHash
  });

  const user = await findUserById(id);

  return { user, token: createToken(user) };
};

export const loginUser = async ({ email, password }) => {
  const user = await findUserByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  const { password_hash, ...safeUser } = user;

  return {
    user: safeUser,
    token: createToken(user)
  };
};

export const getCurrentUser = async (id) => {
  const user = await findUserById(id);

  if (!user) {
    const error = new Error("User account no longer exists.");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

export const changePassword = async (id, currentPassword, newPassword) => {
  const user = await findUserByEmail(
    (await findUserById(id)).email
  );

  if (!user || !(await bcrypt.compare(currentPassword, user.password_hash))) {
    const error = new Error("Current password is incorrect.");
    error.statusCode = 400;
    throw error;
  }

  const passwordHash = await bcrypt.hash(
    newPassword,
    env.BCRYPT_SALT_ROUNDS
  );

  await updateUserPassword(id, passwordHash);
};
