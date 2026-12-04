
import * as adminService from "./admin.service.js";

export const dashboard = async (req, res, next) => {
  try {
    const stats = await adminService.dashboard();
    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const user = await adminService.createUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};

export const createStore = async (req, res, next) => {
  try {
    const store = await adminService.createStore(req.body);
    res.status(201).json({
      success: true,
      message: "Store created successfully.",
      data: { store }
    });
  } catch (error) {
    next(error);
  }
};

export const listUsers = async (req, res, next) => {
  try {
    const result = await adminService.listUsers(req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const userDetails = async (req, res, next) => {
  try {
    const user = await adminService.userDetails(req.params.id);
    res.json({ success: true, data: { user } });
  } catch (error) {
    next(error);
  }
};

export const listStores = async (req, res, next) => {
  try {
    const result = await adminService.listStores(req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
