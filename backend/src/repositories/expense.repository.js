export class ExpenseRepository {
  constructor({ ExpenseModel }) {
    this.ExpenseModel = ExpenseModel;
  }

  async findAllByUser(userId) {
    return this.ExpenseModel.findAll({ where: { userId } });
  }

  async createExpense(data) {
    return this.ExpenseModel.create(data);
  }
}
