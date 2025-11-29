import { Injectable } from '@nestjs/common';
import { DoctorProfileService } from '../doctor-profile/doctor-profile.service';
import { DoctorStatus } from '../doctor-profile/schemas/doctor-profile.schema';

@Injectable()
export class AdminService {
  constructor(private doctorService: DoctorProfileService) {}

  getPendingDoctors() {
    return this.doctorService.findByStatus(DoctorStatus.PENDING);
  }

  approveDoctor(id: string) {
    return this.doctorService.updateStatus(id, DoctorStatus.APPROVED);
  }

  rejectDoctor(id: string) {
    return this.doctorService.updateStatus(id, DoctorStatus.REJECTED);
  }
}
