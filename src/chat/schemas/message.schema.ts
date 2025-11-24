import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MessageDocument = Message & Document;

export enum MessageSender {
  USER = 'user',
  BOT = 'bot',
}

@Schema({ timestamps: true })
export class Message {
  @Prop({ type: Types.ObjectId, ref: 'Conversation', required: true })
  conversationId: Types.ObjectId;

  @Prop({ enum: MessageSender, required: true })
  sender: MessageSender;

  @Prop({ type: String, required: true })
  content: string;

  @Prop({ type: String, required: false })
  intent?: string;

  @Prop({ type: Object, required: false })
  metadata?: Record<string, any>;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
