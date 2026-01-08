import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { FlightsModule } from './flights/flights.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
   TypeOrmModule.forRoot({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [],
    autoLoadEntities: true,
    synchronize: true,
    logging: false,
  }),
  UsersModule, FlightsModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
