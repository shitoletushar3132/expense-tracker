import express from "express";
import cors from "cors";
import helmet from "helmet";
import "express-async-errors";
import { createExpenseRouter } from "./controllers/expense.controller.js";

export function createApp(container) {
  const app = express();
  app.use(express.json());
  app.use(cors());
  app.use(helmet());

  const expenseRouter = createExpenseRouter({
    expenseService: container.resolve("expenseService"),
  });

  app.use("/api/expenses", expenseRouter);
  return app;
}
