import { Controller, Get } from '@nestjs/common';

import { Public } from '../../core/auth/public.decorator.js';
import { SettingsService } from '../settings/settings.service.js';

export interface AppConfig {
  supportPhone: string;
  /** A trip booked for later starts looking for a driver this many minutes before its pickup time. */
  scheduledDispatchLeadMin: number;
}

/** Public settings both apps read at start-up: support phone, booking lead time. */
@Public()
@Controller('app-config')
export class AppConfigController {
  constructor(private readonly settings: SettingsService) {}

  @Get()
  async get(): Promise<AppConfig> {
    const s = await this.settings.all();
    return {
      supportPhone: s.supportPhone,
      scheduledDispatchLeadMin: s.scheduledDispatchLeadMin,
    };
  }
}
