import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json, urlencoded } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Parser para JSON
  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ extended: true }));

  app.setGlobalPrefix('api/v1');

  await app.listen(3000);
  console.log('🚀 KYBA API corriendo en: http://localhost:3000/api/v1');
}
bootstrap();
