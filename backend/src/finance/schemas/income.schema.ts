import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type IncomeDocument = HydratedDocument<Income>;

@Schema()
export class Income {
    @Prop({ required: true })
    source: string; // e.g., 'Business', 'Job'

    @Prop({ required: true })
    amount: number;

    @Prop({ required: true })
    date: Date;

    @Prop()
    category: string;
}

export const IncomeSchema = SchemaFactory.createForClass(Income);
