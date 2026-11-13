import { Module } from '@nestjs/common';

import { AppConfigController } from './app-config.controller.js';

/** Public app configuration (support phone, booking lead time). */
@Module({ controllers: [AppConfigController] })
export class AppConfigModule {}
