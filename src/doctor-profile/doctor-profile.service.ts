import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  DoctorProfile,
  DoctorProfileDocument,
  DoctorStatus,
} from './schemas/doctor-profile.schema';
import { RegisterDto } from '../auth/dto/register.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';

@Injectable()
export class DoctorProfileService {
  constructor(
    @InjectModel(DoctorProfile.name)
    private doctorModel: Model<DoctorProfileDocument>,
  ) {}

 async createProfile(userId: string | Types.ObjectId, dto: RegisterDto) {
    const profile = new this.doctorModel({
      userId,
      speciality: dto.speciality,
      registrationNumber: dto.registrationNumber,
      degree: dto.degree,
      experienceYears: dto.experienceYears,
      phone: dto.phone,
      status: DoctorStatus.PENDING,
    });
    return profile.save();
  }

  async findByUserId(userId: string | Types.ObjectId) {
    return this.doctorModel.findOne({ userId }).exec();
  }

  async findByStatus(status: DoctorStatus) {
    return this.doctorModel.find({ status }).exec();
  }




async updateStatus(id: string, status: DoctorStatus) {
  return this.doctorModel.updateOne(
    { _id: new Types.ObjectId(id) },   // ✅ CORRECT
    { status }
  );
}


  async updateProfile(userId: string, dto: Partial<UpdateDoctorProfileDto>) {
  return this.doctorModel.findOneAndUpdate(
    { userId },
    { $set: dto },
    { new: true }
  );
}



}
