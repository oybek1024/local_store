import { NestFactory, Reflector } from "@nestjs/core";
import { AppModule } from "./app.module";
import { basicLog } from "@/utils/logs";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import {
  ClassSerializerInterceptor,
  ValidationPipe,
  VersioningType,
} from "@nestjs/common";
import { GlobalErrorFilter } from "./filters/error.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const appPort = +process.env.PORT || 3010;

  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      validateCustomDecorators: true,
    }),
  );

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalFilters(new GlobalErrorFilter());

  app.setGlobalPrefix("api");
  app.enableVersioning({
    type: VersioningType.URI,
  });

  const config = new DocumentBuilder()
    .setTitle("Consumer Back")
    .setDescription("This project is built by Nest JS")
    .setVersion("3.0")
    .addServer(`http://localhost:${appPort}`)
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("swagger", app, document, {
    swaggerOptions: {
      tagsSorter: "alpha",
      operationsSorter: "alpha",
    },
  });

  await app.listen(appPort);
}

bootstrap().then(() => {
  const appPort = +process.env.PORT || 3010;
  basicLog(
    `Application is running 🚀 on: http://localhost:${appPort}/api`,
    "yellow",
  );
  basicLog(`Swagger: 🏝  http://localhost:${appPort}/swagger`, "magenta");
});
