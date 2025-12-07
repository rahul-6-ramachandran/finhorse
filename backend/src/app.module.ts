import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FinanceModule } from './finance/finance.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/finance-tracker'),
    FinanceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
