import jwt from "jsonwebtoken";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import express from "express";

const loginRouter = express.Router();

loginRouter.post("/", async (request, response) => {
  const { username, password } = request.body;

  const user = await User.findOne({ username });

  const passwordCorrect =
    user === null ? false : await bcrypt.compare(password, user.passwordHash);

  if (!(user && passwordCorrect)) {
    return response.status(401).json({ error: "invalid username or password" });
  }

  const userForToken = {
    username: user.username,
    id: user._id,
  };

  // userForToken es la información que quieres que el servidor "recuerde" sobre el usuario 
  // sin tener que consultar la BBDD en cada click.
  // El SECRET se utiliza para aplicar un algortimo matemático a los datos. Sólo lo conoce 
  // el servidor. Evita suplantación de identidad.
  // Hacemos que expire cada hora. Supone que el usuario se vuelva a logear
  const token = jwt.sign(userForToken, process.env.SECRET, {
    expiresIn: 60 * 60,
  });

  response.status(200).send({ token, username: username, name: user.name });
});

export default loginRouter;
