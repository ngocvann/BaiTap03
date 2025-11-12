import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/connectDB";

export class User extends Model {
  public id!: number;
  public email!: string;
  public firstName!: string;
  public lastName!: string;
  public address!: string;
}

User.init(
  {
    email: { type: DataTypes.STRING, allowNull: false },
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    address: DataTypes.STRING,
  },
  { sequelize, tableName: "users" }
);
