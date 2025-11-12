import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import webRoutes from "./routes/web";
import { connectDB } from "./config/connectDB";

dotenv.config();

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.set("views", "./src/views");

connectDB();

app.use("/", webRoutes);

const PORT = process.env.PORT || 8088;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
