import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ discriminatorKey: 'role', timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true, enum: ['admin', 'doctor', 'patient'] })
  role: string;

  @Prop()
  phoneNumber: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

export type DoctorDocument = Doctor & Document;

@Schema()
export class Doctor extends User {
  @Prop()
  specialization: string;

  @Prop()
  experience: number;

  @Prop()
  consultationFee: number;

  @Prop()
  bio: string;

  @Prop({ type: [String] })
  availableSlots: string[];
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);

export type PatientDocument = Patient & Document;

@Schema()
export class Patient extends User {
  @Prop()
  dateOfBirth: Date;

  @Prop()
  bloodGroup: string;

  @Prop({ type: [String] })
  allergies: string[];

  @Prop({ type: [String] })
  medicalHistory: string[];
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
