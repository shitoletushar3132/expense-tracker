import { createContainer, asClass, asValue } from "awilix";
import { Expense } from "./models/expense.model.js";
import { ExpenseRepository } from "./repositories/expense.repository.js";
import { ExpenseService } from "./services/expense.service.js";

const container = createContainer();

container.register({
  ExpenseModel: asValue(Expense),
  expenseRepository: asClass(ExpenseRepository).singleton(),
  expenseService: asClass(ExpenseService).singleton(),
});

export default container;
