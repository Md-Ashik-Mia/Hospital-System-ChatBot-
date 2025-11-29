import { IsBoolean, IsNumber, IsOptional, IsString, IsArray } from 'class-validator';

export class UpdateDoctorProfileDto {
  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsNumber()
  consultationFee?: number;

  @IsOptional()
  @IsArray()
  consultationModes?: string[]; // ['chat', 'video', 'audio']

  @IsOptional()
  @IsBoolean()
  isAutoAIReplyEnabled?: boolean;

  @IsOptional()
  @IsString()
  aiInstructions?: string;
}
