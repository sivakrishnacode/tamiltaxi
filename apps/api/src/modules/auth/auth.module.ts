import { Module } from '@nestjs/common';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { OtpService } from './otp.service.js';
import { SmsClient } from './sms.client.js';
import { WatxClient } from './watx.client.js';

/** OTP login (codes on WhatsApp through WatxClient, SMS through SmsClient as the backup) and token issuing. */
@Module({ controllers: [AuthController], providers: [AuthService, OtpService, WatxClient, SmsClient], exports: [AuthService] })
export class AuthModule {}
