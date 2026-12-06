import { Transform } from 'class-transformer';
import { IsIn, IsOptional, Matches } from 'class-validator';

import { NormalizePhone } from '../../../core/validation/normalize-phone.js';

/** The app signing in: decides which role an admin's token gets ([loginRole]). The admin panel signs in by email. */
export const LOGIN_APPS = ['passenger', 'driver'] as const;
export type LoginApp = (typeof LOGIN_APPS)[number];

/** POST /auth/verify body. */
export class VerifyOtpDto {
  @NormalizePhone()
  @Matches(/^(\+91)?[6-9]\d{9}$/, { message: 'Enter a valid 10-digit Indian mobile number' })
  phone: string;

  @Matches(/^\d{6}$/, { message: 'OTP must be 6 digits' })
  code: string;

  /**
   * Which app is signing in: `passenger` or `driver` (any case). A phone code never gives an ADMIN token: the admin
   * panel signs in with email and password (POST /auth/admin/login). A DRIVER login still needs POST /drivers to
   * register a vehicle.
   */
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.toLowerCase() : value))
  @IsIn(LOGIN_APPS, { message: 'app must be passenger or driver. Admins sign in with email and password' })
  app?: LoginApp;
}
