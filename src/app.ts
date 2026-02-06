import express from "express";
import orderRoute from "./routes/order.route";

const app = express();
app.use(express.json());

app.use("/orders", orderRoute);

export default app;