import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

import { Task } from './tasks/task.model';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (ConfigService: ConfigService) => ({
        // dialect: ConfigService.get('DB_DIALECT'),
        // host: ConfigService.get('DB_HOST'),
        // port: ConfigService.get('DB_PORT'),
        // username: ConfigService.get('DB_USERNAME'),
        // password: ConfigService.get('DB_PASSWORD'),
        // database: ConfigService.get('DB_NAME'),

        dialect: 'postgres',
        host: '127.0.0.1',
        port: 5432,
        username: 'postgres',
        password: 'P@ssw0rd',
        database: 'database',
        models: [Task],
      }),
      inject: [ConfigService],
    }),
    TasksModule,
  ],
})
export class AppModule {}
