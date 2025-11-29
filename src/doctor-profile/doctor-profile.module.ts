import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  DoctorProfile,
  DoctorProfileSchema,
} from './schemas/doctor-profile.schema';
import { DoctorProfileService } from './doctor-profile.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DoctorProfile.name, schema: DoctorProfileSchema },
    ]),
  ],
  providers: [DoctorProfileService],
  exports: [DoctorProfileService],  // IMPORTANT
})
export class DoctorProfileModule {}
