// import { Injectable } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model, Types } from 'mongoose';
// import { DoctorSchedule, DoctorScheduleDocument } from './schemas/doctor-schedule.schema';
// import { CreateScheduleDto } from './dto/create-schedule.dto';

// @Injectable()
// export class DoctorScheduleService {
//   constructor(
//     @InjectModel(DoctorSchedule.name)
//     private scheduleModel: Model<DoctorScheduleDocument>,
//   ) {}

//   async create(doctorId: string | Types.ObjectId, dto: CreateScheduleDto) {
//     const schedule = new this.scheduleModel({
//       doctorId,
//       ...dto,
//     });
//     return schedule.save();
//   }

//   async findForDoctor(doctorId: string) {
//     return this.scheduleModel.find({ doctorId }).exec();
//   }

//   async remove(id: string) {
//     return this.scheduleModel.findByIdAndDelete(id).exec();
//   }
// }




import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { DoctorSchedule, DoctorScheduleDocument } from './schemas/doctor-schedule.schema';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@Injectable()
export class DoctorScheduleService {
  constructor(
    @InjectModel(DoctorSchedule.name)
    private scheduleModel: Model<DoctorScheduleDocument>,
  ) {}

  async create(userId: string | Types.ObjectId, dto: CreateScheduleDto) {
    const schedule = new this.scheduleModel({
      userId: new Types.ObjectId(userId),
      ...dto,
    });
    return schedule.save();
  }

  async findForDoctor(userId: string | Types.ObjectId) {
    return this.scheduleModel.find({
      userId: new Types.ObjectId(userId),
    }).exec();
  }

  async remove(id: string, userId: string | Types.ObjectId) {
    return this.scheduleModel.deleteOne({
      _id: new Types.ObjectId(id),
      userId: new Types.ObjectId(userId),
    });
  }
}
