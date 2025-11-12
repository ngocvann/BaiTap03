"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = exports.createUser = void 0;
const user_model_1 = require("../models/user.model");
const createUser = async (data) => {
    return await user_model_1.User.create(data);
};
exports.createUser = createUser;
const getAllUsers = async () => {
    return await user_model_1.User.findAll();
};
exports.getAllUsers = getAllUsers;
const getUserById = async (id) => {
    return await user_model_1.User.findByPk(id);
};
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    const user = await user_model_1.User.findByPk(id);
    if (user) {
        return await user.update(data);
    }
    return null;
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    const user = await user_model_1.User.findByPk(id);
    if (user) {
        await user.destroy();
    }
};
exports.deleteUser = deleteUser;
