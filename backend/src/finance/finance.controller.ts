import { Controller, Get, Post } from '@nestjs/common';
import { FinanceService } from './finance.service';

@Controller('finance')
export class FinanceController {
    constructor(private readonly financeService: FinanceService) { }

    @Post('seed')
    seed() {
        return this.financeService.seed();
    }

    @Get('summary')
    getSummary() {
        return this.financeService.getSummary();
    }

    @Get('income')
    getIncomes() {
        return this.financeService.getIncomes();
    }

    @Get('expense')
    getExpenses() {
        return this.financeService.getExpenses();
    }

    @Get('investment')
    getInvestments() {
        return this.financeService.getInvestments();
    }

    @Get('insurance')
    getInsurances() {
        return this.financeService.getInsurances();
    }

    @Get('savings')
    getSavings() {
        return this.financeService.getSavings();
    }

    @Get('loans')
    getLoans() {
        return this.financeService.getLoans();
    }
}
