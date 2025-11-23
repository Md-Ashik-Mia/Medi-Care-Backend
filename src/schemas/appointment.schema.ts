import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';

export type AppointmentDocument = Appointment & Document;

@Schema({ timestamps: true })
export class Appointment {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  patient: User;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  doctor: User;

  @Prop({ required: true })
  dateTime: Date;

  @Prop({ required: true, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' })
  status: string;

  @Prop({ required: true, enum: ['video', 'chat', 'visit'] })
  type: string;

  @Prop({ default: false })
  isPaid: boolean;
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment);
