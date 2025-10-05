import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpStatus } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Dev Nest API')
    .setDescription('API for dev nest operation. Test before production')
    .addTag(
      'Auth',
      'Operation about authentcation including regiser, login etc.'
    )
    .addTag('root', 'Operation about root')
    .addServer('http://localhost:3000', 'local test server')
    .addServer('http://api.devnest.com', 'production server')
    .addGlobalResponse({
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      description: 'Internal server error'
    })
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
