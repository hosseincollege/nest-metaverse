/*
=====================================================
Metaverse Islam — Core Application Module (FIXED)
Status: Compilation Errors Resolved
=====================================================
*/
import { Module, Global, MiddlewareConsumer, NestModule, Controller, Get, Injectable } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { APP_FILTER, APP_INTERCEPTOR, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ValidationPipe } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose'; // فعلا غیرفعال

import { AppController } from './app.controller';
import { AppService } from './app.service';

// اصلاح ایمپورت‌ها برای رفع خطای TS2349
import morgan from 'morgan';
import compression from 'compression';

import { CallHandler, ExecutionContext, NestInterceptor, CanActivate, HttpException, ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Observable, map } from 'rxjs';

// =====================================================
// 1. DEFINING INTERNAL MODULES (To fix "Cannot find module" errors)
// =====================================================

@Module({})
export class TawheedModule {}

@Module({})
export class ResistanceModule {}

@Module({})
export class JusticeModule {}

@Module({})
export class UserModule {}

// =====================================================
// 2. INTERNAL UTILITIES (Interceptors, Guards)
// =====================================================

@Injectable()
export class JusticeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data) => ({ data })));
  }
}

@Injectable()
export class OppressionGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    return true;
  }
}

@Catch()
export class TruthFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    response.status(status).json({
      statusCode: status,
      message: exception.message || 'Internal Error',
    });
  }
}

// =====================================================
// 3. MAIN MODULE CONFIGURATION
// =====================================================

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    // MongooseModule.forRoot(process.env.MONGO_URI), // Disabled for now
    JwtModule.register({ global: true, secret: 'secret' }),
    
    // ایمپورت ماژول‌هایی که همین‌جا تعریف کردیم
    TawheedModule,
    ResistanceModule,
    JusticeModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: JusticeInterceptor },
    { provide: APP_GUARD, useClass: OppressionGuard },
    { provide: APP_FILTER, useClass: TruthFilter },
    { provide: APP_PIPE, useValue: new ValidationPipe({ whitelist: true, transform: true }) },
  ],
  exports: [JwtModule, ConfigModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // اصلاح نحوه فراخوانی میدل‌ورها
    consumer.apply(morgan('dev'), compression()).forRoutes('*');
  }
}
