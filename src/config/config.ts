import { Dialect } from "sequelize";

interface DBConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  dialect: Dialect;
}

const config: { [key: string]: DBConfig } = {
  development: {
    username: "root",
    password: "123456",
    database: "node_fullstack",
    host: "127.0.0.1",
    dialect: "mysql",
  },
};

export default config;
