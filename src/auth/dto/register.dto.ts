import { IsEmail, IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { UserRole } from '../../user/schemas/user.schema';

export class RegisterDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsString()
  role: UserRole;

  // Doctor fields
  @IsOptional()
  speciality?: string;

  @IsOptional()
  registrationNumber?: string;

  @IsOptional()
  degree?: string;

  @IsOptional()
  experienceYears?: number;

  @IsOptional()
  phone?: string;
}
