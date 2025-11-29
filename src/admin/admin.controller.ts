import { Controller, Get, Patch, Param } from '@nestjs/common';
import { AdminService } from './admin.service';
// import { Roles } from '../common/decorators/roles.decorator';
import { Roles } from 'src/common/decorators/roles.decorators';

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Roles('admin')
  @Get('doctors/pending')
  getPending() {
    return this.adminService.getPendingDoctors();
  }

  @Roles('admin')
  @Patch('doctors/:id/approve')
  approve(@Param('id') id: string) {
    return this.adminService.approveDoctor(id);
  }

  @Roles('admin')
  @Patch('doctors/:id/reject')
  reject(@Param('id') id: string) {
    return this.adminService.rejectDoctor(id);
  }
}
