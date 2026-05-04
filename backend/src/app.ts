import express from "express";
import cors from "cors";
import orderRoutes from "./routes/orders";
import config from "config";

const app = express();

app.use(
  cors({
    origin: config.get<string>("frontendUrl"),
    methods: ["POST"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json());
app.use("/orders", orderRoutes);

export default app;
