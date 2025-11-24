/*
=========================================================
Metaverse Islam Backend — Core Bootstrap
Author: Hossein Mahzadi

Main Entry Point (NestJS)
Purpose:
Build the central core server representing the "heart" of
Islam — Tawheed, Justice, Resistance, and Human Freedom.
This server isn't just technical; every request symbolizes
a quest for truth in the virtual world.
=========================================================
*/

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  ValidationPipe,
  ConsoleLogger, // Updated for NestJS v9+
  VersioningType,
} from '@nestjs/common';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { json, urlencoded } from 'express';

// 🌙 Custom Philosophy Layer (Logger Logic)
// This logger translates technical events into spiritual milestones.
class IslamicLogger extends ConsoleLogger {
  log(message: any, ...optionalParams: any[]) {
    super.log(`🌟 [TRUTH] ${message}`, ...optionalParams);
  }
  warn(message: any, ...optionalParams: any[]) {
    super.warn(`⚠️ [RESISTANCE ALERT] ${message}`, ...optionalParams);
  }
  error(message: any, ...optionalParams: any[]) {
    super.error(`🔥 [OPPRESSION DETECTED] ${message}`, ...optionalParams);
  }
}

// 🕋 Bootstrap function
async function bootstrap() {
  
  // 1. Create the Application with Custom Logger
  const app = await NestFactory.create(AppModule, {
    logger: new IslamicLogger(), // Use our custom spiritual logger
    cors: {
      origin: '*', // Allow all resistant fronts (clients) to connect
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      credentials: true,
    },
  });

  const logger = new IslamicLogger();
  logger.setContext('MetaverseCore');

  logger.log('🌙 Initializing Metaverse Islam backend architecture...');

  // 2. Security Layer (Represents the "Armor of Faith")
  // Protects the core from malicious attacks (Arrogance of Hackers)
  app.use(helmet());
  app.use(cookieParser());
  app.use(json({ limit: '50mb' })); // Allow large payloads (Truth is heavy)
  app.use(urlencoded({ extended: true }));

  // 3. API Versioning & Validation
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    })
  );

  // Universal Route Prefix
  app.setGlobalPrefix('api');

  // 4. Dynamic Startup Sequence (Philosophical Loading)
  logger.log('🔹 Step 1: Establishing Connection to Truth Engine...');
  await new Promise((res) => setTimeout(res, 500));
  
  logger.log('🔹 Step 2: Shielding Against Data Injustice...');
  await new Promise((res) => setTimeout(res, 500));
  
  logger.log('🔹 Step 3: Configuring Divine Routes (Controllers)...');

  // 5. Launch Server
  const port = process.env.PORT || 3300;
  await app.listen(port);

  console.log('\n');
  logger.log(`✅ METAVERSE ISLAM SERVER RUNNING`);
  logger.log(`📡 URL: http://localhost:${port}`);
  logger.log(`⚔️  Mission: "Stand for Truth, Resist Oppression"`);
  logger.log(`🌍 Status: Waiting for Resistance Units (Frontend)...`);
  console.log('\n');
}

bootstrap();
