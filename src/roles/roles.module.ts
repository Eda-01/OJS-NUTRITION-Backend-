import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { AuthModule } from '../auth/auth.module'; // AuthModule'ü ekle
import { PrismaModule } from '../prisma/prisma.module'; 

@Module({
  imports: [AuthModule], 
  controllers: [RolesController],
  providers: [RolesService],
  exports: [RolesService],
})
export class RolesModule {}