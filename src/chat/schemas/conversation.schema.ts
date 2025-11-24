import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ConversationDocument = Conversation & Document;

export enum ConversationStatus {
  ACTIVE = 'active',
  CLOSED = 'closed',
  ESCALATED = 'escalated',
}

@Schema({ timestamps: true })
export class Conversation {
  @Prop({ type: Types.ObjectId, required: false })
  userId?: Types.ObjectId; // optional link to patient/user

  @Prop({ enum: ConversationStatus, default: ConversationStatus.ACTIVE })
  status: ConversationStatus;

  @Prop({ type: String, required: false })
  currentStep?: string;

  @Prop({ type: Object, required: false })
  context?: Record<string, any>;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);

