import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FinanceService } from './finance.service';
import { FinanceController } from './finance.controller';
import { Income, IncomeSchema } from './schemas/income.schema';
import { Expense, ExpenseSchema } from './schemas/expense.schema';
import { Investment, InvestmentSchema } from './schemas/investment.schema';
import { Insurance, InsuranceSchema } from './schemas/insurance.schema';
import { Savings, SavingsSchema } from './schemas/savings.schema';
import { Loan, LoanSchema } from './schemas/loan.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Income.name, schema: IncomeSchema },
            { name: Expense.name, schema: ExpenseSchema },
            { name: Investment.name, schema: InvestmentSchema },
            { name: Insurance.name, schema: InsuranceSchema },
            { name: Savings.name, schema: SavingsSchema },
            { name: Loan.name, schema: LoanSchema },
        ]),
    ],
    controllers: [FinanceController],
    providers: [FinanceService],
})
export class FinanceModule { }
