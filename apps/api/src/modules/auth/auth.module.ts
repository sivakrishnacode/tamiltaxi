import { Module } from '@nestjs/common';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { OtpService } from './otp.service.js';
import { SmsClient } from './sms.client.js';

/** OTP login (codes by SMS through SmsClient, StartMessaging) and token issuing. */
@Module({ controllers: [AuthController], providers: [AuthService, OtpService, SmsClient], exports: [AuthService] })
export class AuthModule {}
