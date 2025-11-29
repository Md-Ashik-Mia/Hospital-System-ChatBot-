import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ChatModule } from './chat/chat.module';
import { ConfigModule } from '@nestjs/config';
import { DoctorProfileModule } from './doctor-profile/doctor-profile.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { DoctorSchedule } from './doctor-schedule/schemas/doctor-schedule.schema';
import { DoctorScheduleModule } from './doctor-schedule/doctor-schedule.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot('mongodb+srv://itsmdashikmia_db_user:0yDiQB9I2K74ePAI@cluster0.xhvwjkw.mongodb.net/MediCare?retryWrites=true&w=majority&appName=Cluster0'),
    UserModule,
    ChatModule,
    DoctorProfileModule,
    AuthModule,
    AdminModule,
    DoctorScheduleModule,
  ],
  providers:[AppService],
  controllers:[AppController]

})
export class AppModule {}
