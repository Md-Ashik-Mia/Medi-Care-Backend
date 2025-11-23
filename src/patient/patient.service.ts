import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Appointment, AppointmentDocument } from '../schemas/appointment.schema';
import { Payment, PaymentDocument } from '../schemas/payment.schema';
import { Patient, PatientDocument } from '../schemas/user.schema';

@Injectable()
export class PatientService {
  constructor(
    @InjectModel(Patient.name) private patientModel: Model<PatientDocument>,
    @InjectModel(Appointment.name) private appointmentModel: Model<AppointmentDocument>,
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
  ) {}

  async getAppointments(patientId: string) {
    return this.appointmentModel.find({ patient: patientId }).exec();
  }

  async updateProfile(patientId: string, data: Partial<Patient>) {
    return this.patientModel.findByIdAndUpdate(patientId, data, { new: true }).exec();
  }

  async updateMedicalHistory(patientId: string, history: string[]) {
    return this.patientModel.findByIdAndUpdate(patientId, { medicalHistory: history }, { new: true }).exec();
  }

  async bookAppointment(patientId: string, doctorId: string, dateTime: string, type: string) {
    // 1. Check if doctor exists and has the slot available
    // Note: In a real app, we'd check the Doctor model's availableSlots.
    // For this MVP, we'll assume the client sends a valid slot string.

    // 2. Create Appointment
    const appointment = new this.appointmentModel({
      patient: patientId,
      doctor: doctorId,
      dateTime: new Date(dateTime),
      type,
      status: 'pending',
    });
    await appointment.save();

    // 3. Remove slot from Doctor's availability (Optional for MVP but good to have)
    // await this.doctorModel.findByIdAndUpdate(doctorId, { $pull: { availableSlots: dateTime } });

    return appointment;
  }
}
