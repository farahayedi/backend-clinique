import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Active la validation automatique des DTOs
  app.useGlobalPipes(new ValidationPipe());

  // Configuration de la documentation Swagger accessible sur /api
  const config = new DocumentBuilder()
    .setTitle('API Clinique')
    .setDescription('API REST pour la gestion des patients et des médecins')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000);
}
bootstrap();