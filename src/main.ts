import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Statik dosya servisi (Ürün fotoğrafları için gerekecek)
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Döküman kuralı: Tüm endpoint'lerin başına /api ekler
  app.setGlobalPrefix('api');

  // Validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // CORS politikası (Frontend bağlanırken gerekecek)
  app.enableCors();

  await app.listen(3000);
  console.log(`🚀 Uygulama çalışıyor: http://localhost:3000/api`);
}
bootstrap();