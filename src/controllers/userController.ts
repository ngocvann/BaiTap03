import { Request, Response } from "express";
import * as userService from "../services/userService";

export const getUsers = async (req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  res.render("users/findAllUser", { data: users });
};

export const postUser = async (req: Request, res: Response) => {
  await userService.createUser(req.body);
  res.redirect("/users");
};

export const editUser = async (req: Request, res: Response) => {
  const user = await userService.getUserById(Number(req.query.id));
  res.render("users/editUser", { user });
};

export const putUser = async (req: Request, res: Response) => {
  await userService.updateUser(Number(req.body.id), req.body);
  res.redirect("/users");
};

export const deleteUser = async (req: Request, res: Response) => {
  await userService.deleteUser(Number(req.query.id));
  res.redirect("/users");
};
