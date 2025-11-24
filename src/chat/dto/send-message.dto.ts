import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SendMessageDto {
  @IsOptional()
  @IsMongoId()
  conversationId?: string; // if missing -> start new conversation

  @IsString()
  @IsNotEmpty()
  message: string;
}
