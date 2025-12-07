import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type InsuranceDocument = HydratedDocument<Insurance>;

@Schema()
export class Insurance {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    type: string; // Health, Term, Vehicle

    @Prop()
    coverageAmount: number;

    @Prop()
    premiumAmount: number;

    @Prop()
    benefits: string;
}

export const InsuranceSchema = SchemaFactory.createForClass(Insurance);
