import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Income, IncomeDocument } from './schemas/income.schema';
import { Expense, ExpenseDocument } from './schemas/expense.schema';
import { Investment, InvestmentDocument } from './schemas/investment.schema';
import { Insurance, InsuranceDocument } from './schemas/insurance.schema';
import { Savings, SavingsDocument } from './schemas/savings.schema';
import { Loan, LoanDocument } from './schemas/loan.schema';

@Injectable()
export class FinanceService {
    constructor(
        @InjectModel(Income.name) private incomeModel: Model<IncomeDocument>,
        @InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>,
        @InjectModel(Investment.name) private investmentModel: Model<InvestmentDocument>,
        @InjectModel(Insurance.name) private insuranceModel: Model<InsuranceDocument>,
        @InjectModel(Savings.name) private savingsModel: Model<SavingsDocument>,
        @InjectModel(Loan.name) private loanModel: Model<LoanDocument>,
    ) { }

    async getSummary() {
        const totalIncome = await this.incomeModel.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]);
        const totalExpense = await this.expenseModel.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]);

        return {
            income: totalIncome[0]?.total || 0,
            expense: totalExpense[0]?.total || 0,
        };
    }

    // Generic Getters
    async getIncomes() { return this.incomeModel.find().exec(); }
    async getExpenses() { return this.expenseModel.find().exec(); }
    async getInvestments() { return this.investmentModel.find().exec(); }
    async getInsurances() { return this.insuranceModel.find().exec(); }
    async getSavings() { return this.savingsModel.find().exec(); }
    async getLoans() { return this.loanModel.find().exec(); }

    // Seed Data
    async seed() {
        await this.incomeModel.deleteMany({});
        await this.incomeModel.create([
            { source: 'Job', amount: 5000, date: new Date(), category: 'Salary' },
            { source: 'Business', amount: 3000, date: new Date(), category: 'Freelance' }
        ]);

        await this.expenseModel.deleteMany({});
        await this.expenseModel.create([
            { title: 'Groceries', amount: 200, category: 'Food' },
            { title: 'Rent', amount: 1200, category: 'Bills' },
        ]);

        await this.investmentModel.deleteMany({});
        await this.investmentModel.create([
            { name: 'Apple', type: 'Stock', amountInvested: 5000, currentValue: 6000 },
            { name: 'Bitcoin', type: 'Crypto', amountInvested: 2000, currentValue: 2500 }
        ]);

        return { message: 'Database seeded successfully' };
    }
}
