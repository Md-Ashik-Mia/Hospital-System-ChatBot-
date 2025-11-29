import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { DoctorProfileModule } from '../doctor-profile/doctor-profile.module';

@Module({
  imports: [
    DoctorProfileModule,   // ✅ REQUIRED
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
