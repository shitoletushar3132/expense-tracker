export class ExpenseService {
  constructor({ expenseRepository }) {
    this.expenseRepository = expenseRepository;
  }

  async getExpensesByUser(userId) {
    return this.expenseRepository.findAllByUser(userId);
  }

  async addExpense(userId, data) {
    return this.expenseRepository.createExpense({ ...data, userId });
  }
}
