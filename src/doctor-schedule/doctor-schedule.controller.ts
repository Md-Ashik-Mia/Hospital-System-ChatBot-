import { Controller, Post, Body, Req, UseGuards, Get, Delete, Param } from '@nestjs/common';
import { DoctorScheduleService } from './doctor-schedule.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { Roles } from 'src/common/decorators/roles.decorators';
import { RolesGuard } from '../common/guards/roles.guard';
// import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserRole } from '../user/schemas/user.schema';

@Controller('doctor/schedule')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.DOCTOR)
export class DoctorScheduleController {
  constructor(private scheduleService: DoctorScheduleService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateScheduleDto) {
    const doctorId = req.user.sub;
    return this.scheduleService.create(doctorId, dto);
  }

  @Get()
  list(@Req() req) {
    const doctorId = req.user.sub;
    return this.scheduleService.findForDoctor(doctorId);
  }

  @Delete(':id')
  remove(@Req() req, @Param('id') id: string) {
    const doctorId = req.user.sub;
    return this.scheduleService.remove(id, doctorId);
  }
}
