import { MiddlewareConsumer, Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { ResponseInterceptor } from "./interceptors/response.interceptor";
import { LogMiddleware } from "./middlewares/log";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "@api/users/users.module";
import { AuthModule } from "./auth/auth.module";
import { FilesModule } from "@api/files/files.module";
import { OrganizationsModule } from "@api/organizations/organizations.module";
import { CategoriesModule } from "@api/categories/categories.module";
import { ProductsModule } from "@api/products/products.module";
import { OrdersModule } from "@api/orders/orders.module";

import db from "./config/db";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ".env",
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(db),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN },
      global: true,
    }),
    UsersModule,
    AuthModule,
    FilesModule,
    OrganizationsModule,
    CategoriesModule,
    ProductsModule,
    OrdersModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogMiddleware).forRoutes("*");
  }
}
