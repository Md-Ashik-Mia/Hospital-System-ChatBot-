import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DoctorScheduleDocument = DoctorSchedule & Document;

@Schema({ timestamps: true })
export class DoctorSchedule {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  doctorId: Types.ObjectId;

  @Prop({ required: true })
  dayOfWeek: number; // 0 = Sunday ... 6 = Saturday

  @Prop({ required: true })
  startTime: string; // "09:00"

  @Prop({ required: true })
  endTime: string; // "13:00"

  @Prop({ default: 15 })
  slotDurationMinutes: number;
}

export const DoctorScheduleSchema = SchemaFactory.createForClass(DoctorSchedule);
