import { Body, Controller, Get, Param, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DoctorService } from './doctor.service';

@Controller('doctor')
export class DoctorController {
  constructor(private doctorService: DoctorService) {}

  @UseGuards(JwtAuthGuard)
  @Get('appointments')
  async getAppointments(@Request() req) {
    return this.doctorService.getAppointments(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('list')
  async findAll() {
    return this.doctorService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Put('profile')
  async updateProfile(@Request() req, @Body() body: any) {
    return this.doctorService.updateProfile(req.user.userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Put('availability')
  async manageAvailability(@Request() req, @Body() body: { slots: string[] }) {
    return this.doctorService.manageAvailability(req.user.userId, body.slots);
  }

  @UseGuards(JwtAuthGuard)
  @Put('appointments/:id/confirm')
  async confirmAppointment(@Request() req, @Param('id') id: string) {
    return this.doctorService.confirmAppointment(req.user.userId, id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('appointments/:id/cancel')
  async cancelAppointment(@Request() req, @Param('id') id: string) {
    return this.doctorService.cancelAppointment(req.user.userId, id);
  }
}
