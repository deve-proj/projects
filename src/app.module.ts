import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ProjectModule } from './projects/project.module';

@Module({
  imports: [
    ConfigModule.forRoot({
        isGlobal: true,
        envFilePath: ".env"
    }),
    MongooseModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService : ConfigService) => ({
            uri: `mongodb://${configService.get<string>("DB_USER")}:${configService.get<string>("DB_PASSWORD")}@${configService.get<string>("DB_HOST")}:${configService.get<string>("DB_PORT")}/${configService.get<string>("DB_NAME")}?authSource=admin`
        }),
    }),
    ProjectModule
  ],
  controllers: [],
  providers: [],
})

export class AppModule {}