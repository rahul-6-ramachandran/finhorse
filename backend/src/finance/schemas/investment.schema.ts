import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type InvestmentDocument = HydratedDocument<Investment>;

@Schema()
export class Investment {
    @Prop({ required: true })
    name: string; // e.g., 'Apple Stock'

    @Prop({ required: true })
    type: string; // Stock, MF, Crypto

    @Prop({ required: true })
    amountInvested: number;

    @Prop()
    currentValue: number;

    @Prop({ default: false })
    isShortTerm: boolean;
}

export const InvestmentSchema = SchemaFactory.createForClass(Investment);
