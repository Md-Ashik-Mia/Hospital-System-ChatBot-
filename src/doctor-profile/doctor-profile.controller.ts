import { Controller, UseGuards, Patch, Body, Req, Get } from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
// import { Roles } from '../common/decorators/roles.decorator';
import { Roles } from 'src/common/decorators/roles.decorators';
import { RolesGuard } from '../common/guards/roles.guard';
import { UserRole } from '../user/schemas/user.schema';

@Controller('doctor/profile')
@UseGuards( RolesGuard)
@Roles(UserRole.DOCTOR)
export class DoctorProfileController {
  constructor(private doctorService: DoctorProfileService) {}

  @Patch()
  update(@Req() req, @Body() dto: UpdateDoctorProfileDto) {
    const doctorId = req.user.sub; // from JWT
    return this.doctorService.updateProfile(doctorId, dto);
  }

  @Get()
  getProfile(@Req() req) {
    const doctorId = req.user.sub;
    return this.doctorService.findByUserId(doctorId);
  }
}
