import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy'; // 1. Bunu import et

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'COK_GIZLI_KEY', 
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    PrismaService, 
    JwtStrategy // 2. Buraya mutlaka ekle!
  ],
  exports: [AuthService],
})
export class AuthModule {}