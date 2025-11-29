import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { UserService } from '../user/user.service';
import { UserService } from '../user/user.service';
import { DoctorProfileService } from '../doctor-profile/doctor-profile.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { UserRole } from '../user/schemas/user.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private doctorService: DoctorProfileService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const hash = await bcrypt.hash(dto.password, 10);

    const user = await this.userService.create({
      name: dto.name,
      email: dto.email,
      passwordHash: hash,
      role: dto.role,
    });

    if (dto.role === UserRole.DOCTOR) {
      await this.doctorService.createProfile(user._id, dto);
      return { message: 'Doctor registration submitted for approval.' };
    }

    return { message: 'Patient registered successfully.' };
  }

  async login(dto: LoginDto) {
    const user = await this.userService.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(dto.password, user.passwordHash);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    // Doctor must be approved
    if (user.role === UserRole.DOCTOR) {
      const profile = await this.doctorService.findByUserId(user._id);
      if (!profile || profile.status !== 'approved') {
        throw new UnauthorizedException('Doctor not approved yet.');
      }
    }

    const token = this.jwtService.sign({
      sub: user._id,
      role: user.role,
    });

    return { token, user };
  }
}
