import User from "../models/user.js";
import express from "express";
import bcrypt from "bcrypt";

const userRouter = express.Router();

userRouter.get("/", async (request, response) => {
  // En el populate va el nombre de la propiedad (en el esquema) que contiene las referencias!
  const users = await User.find({}).populate("blogs", {
    title: 1,
    url: 1,
    author: 1,
    id: 1,
  });
  response.status(200).json(users);
});

userRouter.post("/", async (request, response) => {
  const { username, name, password } = request.body;

  const missingField = Object.keys(request.body).filter(
    (key) => request.body[key] === "",
  );

  if (missingField.length > 0)
    return response
      .status(400)
      .json({ error: `missing fields [${missingField}]` });

  if (password.length < 3)
    return response
      .status(400)
      .json({ error: "password must have 3 or more characters" });

  const saltRound = 10;
  const passwordHash = await bcrypt.hash(password, saltRound);

  const user = new User({
    username,
    name,
    passwordHash,
    blogs: [],
  });

  const savedUser = await user.save();

  response.status(201).json(savedUser);
});

export default userRouter;
