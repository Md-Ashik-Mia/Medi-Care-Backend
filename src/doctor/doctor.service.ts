import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Appointment, AppointmentDocument } from '../schemas/appointment.schema';
import { Doctor, DoctorDocument } from '../schemas/user.schema';

@Injectable()
export class DoctorService {
  constructor(
    @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
    @InjectModel(Appointment.name) private appointmentModel: Model<AppointmentDocument>,
  ) {}

  async getAppointments(doctorId: string) {
    return this.appointmentModel.find({ doctor: doctorId }).exec();
  }

  async findAll() {
    return this.doctorModel.find().select('-passwordHash').exec();
  }

  async updateProfile(doctorId: string, data: Partial<Doctor>) {
    return this.doctorModel.findByIdAndUpdate(doctorId, data, { new: true }).exec();
  }

  async manageAvailability(doctorId: string, slots: string[]) {
    return this.doctorModel.findByIdAndUpdate(doctorId, { availableSlots: slots }, { new: true }).exec();
  }

  async confirmAppointment(doctorId: string, appointmentId: string) {
    return this.appointmentModel.findOneAndUpdate(
      { _id: appointmentId, doctor: doctorId },
      { status: 'confirmed' },
      { new: true },
    ).exec();
  }

  async cancelAppointment(doctorId: string, appointmentId: string) {
    return this.appointmentModel.findOneAndUpdate(
      { _id: appointmentId, doctor: doctorId },
      { status: 'cancelled' },
      { new: true },
    ).exec();
  }
}
