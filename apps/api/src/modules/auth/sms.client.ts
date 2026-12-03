import { Inject, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';

import type { Env } from '../../core/config/env.js';
import { ENV } from '../../core/config/env.token.js';

const SEND_URL = 'https://api.startmessaging.com/otp/send';
const TIMEOUT_MS = 10_000;

/**
 * Login codes by SMS through StartMessaging (app.startmessaging.com), server-side only: the API key never reaches the
 * apps. No DLT registration of our own: it sends its own approved text, "Your verification code is 123456. Valid for
 * 5 minutes."
 */
@Injectable()
export class SmsClient {
  private readonly logger = new Logger(SmsClient.name);

  constructor(@Inject(ENV) private readonly env: Env) {}

  get isEnabled(): boolean {
    return this.env.smsApiKey.length > 0;
  }

  /** POST /otp/send: [code] to [to] (+91…). A refused or failed send is a 503 the apps show. */
  async sendOtp(to: string, code: string): Promise<void> {
    let res: Response;
    try {
      res = await fetch(SEND_URL, {
        method: 'POST',
        headers: { 'x-api-key': this.env.smsApiKey, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ phoneNumber: to, variables: { otp: code } }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (e) {
      this.logger.warn(`StartMessaging send failed: ${(e as Error).message}`);
      throw SmsClient.unavailable();
    }
    if (res.ok) return;
    // 401 bad key, 402 balance used up, 429 rate limit.
    this.logger.warn(`StartMessaging → ${res.status}: ${(await res.text()).slice(0, 300)}`);
    throw SmsClient.unavailable();
  }

  private static unavailable(): ServiceUnavailableException {
    return new ServiceUnavailableException("Couldn't send the code by SMS. Please try again");
  }
}
