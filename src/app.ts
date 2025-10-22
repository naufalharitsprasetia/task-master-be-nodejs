import express from "express";
import routes from "./routes.js";
import { setupSwagger } from "./config/swagger.js"; // sesuaikan path-nya
import errorHandler from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());

app.use("/api", routes);
setupSwagger(app);

app.use(errorHandler);

export default app;
