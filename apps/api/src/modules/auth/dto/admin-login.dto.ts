import { IsEmail, IsString, MaxLength } from 'class-validator';

import { PASSWORD_MAX } from '../../../core/auth/password.js';

/** POST /auth/admin/login body. */
export class AdminLoginDto {
  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(254)
  email: string;

  @IsString()
  @MaxLength(PASSWORD_MAX)
  password: string;
}
