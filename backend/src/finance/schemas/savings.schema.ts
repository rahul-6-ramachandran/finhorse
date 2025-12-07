import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SavingsDocument = HydratedDocument<Savings>;

@Schema()
export class Savings {
    @Prop({ required: true })
    goalName: string;

    @Prop({ required: true })
    targetAmount: number;

    @Prop({ default: 0 })
    currentAmount: number;

    @Prop()
    category: string;
}

export const SavingsSchema = SchemaFactory.createForClass(Savings);
