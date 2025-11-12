"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
//Load .env từ thư mục gốc của project
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, "../../.env") });
exports.sequelize = new sequelize_1.Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: "mysql",
    port: Number(process.env.DB_PORT) || 3306,
});
const connectDB = async () => {
    try {
        await exports.sequelize.authenticate();
        console.log("Connection established successfully!");
    }
    catch (error) {
        console.error("Unable to connect to the database:", error);
    }
};
exports.connectDB = connectDB;
