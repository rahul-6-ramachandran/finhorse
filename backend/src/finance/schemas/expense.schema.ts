import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ExpenseDocument = HydratedDocument<Expense>;

@Schema()
export class Expense {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    amount: number;

    @Prop({ required: true })
    category: string; // Food, Trip, etc.

    @Prop({ default: Date.now })
    date: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
