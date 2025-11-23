import { Body, Controller, Get, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PatientService } from './patient.service';

@Controller('patient')
export class PatientController {
  constructor(private patientService: PatientService) {}

  @UseGuards(JwtAuthGuard)
  @Get('appointments')
  async getAppointments(@Request() req) {
    return this.patientService.getAppointments(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('profile')
  async updateProfile(@Request() req, @Body() body: any) {
    return this.patientService.updateProfile(req.user.userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Put('medical-history')
  async updateMedicalHistory(@Request() req, @Body() body: { history: string[] }) {
    return this.patientService.updateMedicalHistory(req.user.userId, body.history);
  }

  @UseGuards(JwtAuthGuard)
  @Post('appointments')
  async bookAppointment(@Request() req, @Body() body: { doctorId: string; dateTime: string; type: string }) {
    return this.patientService.bookAppointment(req.user.userId, body.doctorId, body.dateTime, body.type);
  }
}
