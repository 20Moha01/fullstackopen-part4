import logger from "./logger.js";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const requestLogger = (request, response, next) => {
  logger.info("Method:", request.method);
  logger.info("Path:", request.path);
  logger.info("Body:", request.body);
  logger.info("---");
  next();
};

const unknownEndpoint = (request, response) => {
  response.status(404).send({ message: "Page not found (404)" });
};

const errorHandler = (error, request, response, next) => {
  if (error.name === "CastError") {
    return response.status(400).send({ error: "malformatted id" });
  }

  if (error.name === "ValidationError") {
    return response.status(400).send({ error: error.message });
  }

  // Duplicación de username (unique)
  if (error.name === "MongoServerError") {
    return response.status(400).json({ error: "username must be unique" });
  }

  // Para agotamiento de token
  if (error.name === "TokenExpiredError") {
    return response.status(401).json({ error: "token expired" });
  }

  // Token inválido
  if (error.name === "JsoWebTokenError") {
    return response.status(401).json({ error: "token invalid" });
  }

  next(error);
};

// Middleware para la extracción en el servidor del token enviado por el navegador.
const tokenExtractor = (request, response, next) => {
  const authorization = request.get("authorization");
  // De esta manera sabemos si usa el esquema Bearer: "Bearer [Header].[Payload].[Sign]"
  if (authorization && authorization.startsWith("Bearer")) {
    // Quitamos ese comienzo (es decir, Bearer, para dejar el token limpio)
    request.token = authorization.replace("Bearer ", "");
  } else {
    request.token = null;
  }

  // No te olvide de esto si no pasa al siguiente middleware!
  next();
};

// Middleware para la extracción del id del usuario en el servidor.
const userExtractor = async (request, response, next) => {
  const token = request.token;

  const decodedToken = token ? jwt.verify(token, process.env.SECRET) : null;

  if (!decodedToken)
    return response.status(401).json({ error: "invalid token" });

  const user = await User.findById(decodedToken.id);
  request.user = user;

  // No te olvide de esto si no pasa al siguiente middleware!
  next();
};

export default {
  requestLogger,
  unknownEndpoint,
  errorHandler,
  tokenExtractor,
  userExtractor,
};
