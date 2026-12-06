import { ArrayMaxSize, IsArray, IsBoolean, IsEmail, IsEnum, IsOptional, IsString, Length, Matches, MaxLength, ValidateIf } from 'class-validator';

import { PASSWORD_MAX, PASSWORD_MIN } from '../../../core/auth/password.js';
import { AdminLevel } from '../../../generated/prisma/enums.js';

const PASSWORD_RULE = { message: `Password must be ${PASSWORD_MIN}–${PASSWORD_MAX} characters` };

/**
 * POST /admin/team/staff body: someone joins the team by phone (their account is made if they have none) and signs
 * in to the panel with this email and password.
 */
export class AddStaffDto {
  @Matches(/^(\+91)?[6-9]\d{9}$/, { message: 'Enter a 10-digit Indian mobile number' })
  phone: string;

  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(254)
  email: string;

  @IsString()
  @Length(PASSWORD_MIN, PASSWORD_MAX, PASSWORD_RULE)
  password: string;

  @IsOptional()
  @IsString()
  @Length(2, 60)
  name?: string;

  @IsEnum(AdminLevel)
  level: AdminLevel;

  /** SUPPORT: their role. */
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsString()
  @Length(1, 40)
  roleId?: string | null;

  /** A city-limited role: the cities they set up. */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  cityIds?: string[];
}

/** PATCH /admin/team/staff/:userId body. Email and password set or reset their panel sign-in (the first needs both). */
export class UpdateStaffDto {
  @IsOptional()
  @IsString()
  @Length(2, 60)
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(254)
  email?: string;

  @IsOptional()
  @IsString()
  @Length(PASSWORD_MIN, PASSWORD_MAX, PASSWORD_RULE)
  password?: string;

  @IsOptional()
  @IsEnum(AdminLevel)
  level?: AdminLevel;

  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsString()
  @Length(1, 40)
  roleId?: string | null;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  cityIds?: string[];
}

/** POST /admin/team/roles body. */
export class StaffRoleDto {
  @IsString()
  @Length(2, 40)
  name: string;

  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsString()
  @Length(0, 160)
  description?: string | null;

  /** Permission keys (core/auth/permissions.ts). */
  @IsArray()
  @ArrayMaxSize(40)
  @IsString({ each: true })
  permissions: string[];

  @IsOptional()
  @IsBoolean()
  isCityScoped?: boolean;
}

/** PATCH /admin/team/roles/:id body. */
export class UpdateStaffRoleDto {
  @IsOptional()
  @IsString()
  @Length(2, 40)
  name?: string;

  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsString()
  @Length(0, 160)
  description?: string | null;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(40)
  @IsString({ each: true })
  permissions?: string[];

  @IsOptional()
  @IsBoolean()
  isCityScoped?: boolean;
}

/**
 * PUT /admin/me/login body: the signed-in admin changes their own email and/or password. [currentPassword] is needed
 * once they have one; a first sign-in needs both an email and a new password.
 */
export class MyLoginDto {
  @IsOptional()
  @IsString()
  @MaxLength(PASSWORD_MAX)
  currentPassword?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(254)
  email?: string;

  @IsOptional()
  @IsString()
  @Length(PASSWORD_MIN, PASSWORD_MAX, PASSWORD_RULE)
  newPassword?: string;
}
