import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PollsModule } from './core/polls/polls.module';
import { AuthModule } from './core/auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'user',
      password: 'password',
      database: 'interview-app-db',
      autoLoadEntities: true,
    }),
    AuthModule,
    PollsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
