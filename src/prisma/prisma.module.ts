import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // @Global sayesinde bu modülü diğer her yerde import etmemize gerek kalmaz
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Diğer modüllerin bu servise erişebilmesi için dışa aktarıyoruz
})
export class PrismaModule {}