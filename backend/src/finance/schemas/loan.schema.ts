import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LoanDocument = HydratedDocument<Loan>;

@Schema()
export class Loan {
    @Prop({ required: true })
    name: string; // Home Loan, etc.

    @Prop({ required: true })
    totalAmount: number;

    @Prop({ default: 0 })
    paidAmount: number;

    @Prop()
    interestRate: number;

    @Prop()
    monthlyEmi: number;
}

export const LoanSchema = SchemaFactory.createForClass(Loan);
