import express from "express";
import * as userController from "../controllers/userController";

const router = express.Router();
router.get("/", (req, res) => {
  res.redirect("/users");
});
router.get("/create-crud", (req, res) => {
  res.render("users/createUser");
});

router.get("/users", userController.getUsers);
router.post("/post-crud", userController.postUser);
router.get("/edit-crud", userController.editUser);
router.post("/put-crud", userController.putUser);
router.get("/delete-crud", userController.deleteUser);

export default router;
