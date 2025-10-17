import Joi from "joi";

export const expenseSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  amount: Joi.number().positive().required(),
  category: Joi.string().required(),
  date: Joi.date(),
});
