import { IsNumber, IsString } from 'class-validator';

export class CreateScheduleDto {
  @IsNumber()
  dayOfWeek: number;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsNumber()
  slotDurationMinutes: number;
}
