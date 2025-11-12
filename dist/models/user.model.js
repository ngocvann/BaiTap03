"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const connectDB_1 = require("../config/connectDB");
class User extends sequelize_1.Model {
}
exports.User = User;
User.init({
    email: { type: sequelize_1.DataTypes.STRING, allowNull: false },
    firstName: sequelize_1.DataTypes.STRING,
    lastName: sequelize_1.DataTypes.STRING,
    address: sequelize_1.DataTypes.STRING,
}, { sequelize: connectDB_1.sequelize, tableName: "users" });
