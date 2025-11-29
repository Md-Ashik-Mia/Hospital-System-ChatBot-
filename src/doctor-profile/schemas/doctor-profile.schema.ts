// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document, Types } from 'mongoose';

// export type DoctorProfileDocument = DoctorProfile & Document;

// export enum DoctorStatus {
//   PENDING = 'pending',
//   APPROVED = 'approved',
//   REJECTED = 'rejected',
// }

// @Schema({ timestamps: true })
// export class DoctorProfile {
//   @Prop({ type: Types.ObjectId, ref: 'User', required: true })
//   userId: Types.ObjectId;

//   @Prop()
//   speciality: string;

//   @Prop()
//   registrationNumber: string;

//   @Prop()
//   degree: string;

//   @Prop()
//   experienceYears: number;

//   @Prop()
//   phone: string;

//   @Prop()
//   bio: string;

//   @Prop({ default: 0 })
//   consultationFee: number;

//   @Prop({ default: ['chat'] }) // chat, video, audio
//   consultationModes: string[];

//   // AI settings
//   @Prop({ default: false })
//   isAutoAIReplyEnabled: boolean;

//   @Prop({ default: '' })
//   aiInstructions: string;

//   @Prop({ enum: DoctorStatus, default: DoctorStatus.PENDING })
//   status: DoctorStatus;
// }


// export const DoctorProfileSchema = SchemaFactory.createForClass(DoctorProfile);



import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DoctorProfileDocument = DoctorProfile & Document;

export enum DoctorStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Schema({ timestamps: true })
export class DoctorProfile {
  @Prop({ type: Types.ObjectId, required: true })
  userId: Types.ObjectId;

  @Prop()
  speciality: string;

  @Prop()
  registrationNumber: string;

  @Prop()
  degree: string;

  @Prop()
  experienceYears: number;

  @Prop()
  phone: string;

  @Prop({ default: DoctorStatus.PENDING })
  status: DoctorStatus;

  // ⭐ NEW FIELDS
  @Prop({ default: 0 })
  consultationFee: number;

  @Prop({ type: [String], default: [] })
  consultationModes: string[];

  @Prop({ default: false })
  isAutoAIReplyEnabled: boolean;

  @Prop({ default: '' })
  aiInstructions: string;

  @Prop({ default: '' })
  bio: string;
}

export const DoctorProfileSchema = SchemaFactory.createForClass(DoctorProfile);
