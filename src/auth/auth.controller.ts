import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../user/schemas/user.schema';


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

@Post('create-admin')
async createAdmin() {
  const hash = await bcrypt.hash('123456', 10);

  return this.authService.register({
    name: "Admin",
    email: "admin@example.com",
    password: "123456",
    role: UserRole.ADMIN,
  });
}
}
