import express from "express";
import { expenseSchema } from "../validator/expense.validator.js";

export function createExpenseRouter({ expenseService }) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const userId = 1; // for now, static user
    const expenses = await expenseService.getExpensesByUser(userId);
    res.json(expenses);
  });

  router.post("/", async (req, res, next) => {
    try {
      const { error, value } = expenseSchema.validate(req.body);
      if (error) return res.status(400).json({ error: error.details });
      const userId = 1;
      const expense = await expenseService.addExpense(userId, value);
      res.status(201).json(expense);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
