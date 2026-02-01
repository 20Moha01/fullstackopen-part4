// IMPORTACIONES NECESARIAS (UTILS, CORS, EXPRESS, MIDDLEWARES)
import config from "./utils/config.js";
import express from "express";
import cors from "cors";

// ENRUTADORES
import blogRouter from "./controllers/blog.js";
import userRouter from "./controllers/user.js";
import loginRouter from "./controllers/login.js";

import logger from "./utils/logger.js";
import mongoose from "mongoose";
import middlewares from "./utils/middlewares.js";

// CONEXIÓN A LA BBDD DE MONGO
mongoose.set("strictQuery", false);

logger.info("connecting to", config.MONGODB_URI);

mongoose
  .connect(config.MONGODB_URI)
  .then(() => logger.info("connected to MongoDB"))
  .catch((error) => logger.error("error connecting to MongoDB", error));

// CREACIÓN DE LA APLICACIÓN
const app = express();

// MIDDLEWARES DE PRE-PETICIONES A LOS ENDPOINTS
app.use(cors());
app.use(express.static("dist"));
app.use(express.json());
app.use(middlewares.tokenExtractor);
app.use(middlewares.requestLogger);

// ASIGNACIÓN DEL ENRUTADOR PERSONALIZADO CON LAS URLs DE PREFIJO /api/blogs
app.use("/api/blogs", blogRouter);
app.use("/api/users", userRouter);
app.use("/api/login", loginRouter);

// MIDDLEWARES DE POST-PETICIONES A LOS ENDPOINTS
app.use(middlewares.unknownEndpoint);
app.use(middlewares.errorHandler);

export default app;
