import { Transform } from 'class-transformer';
import { IsEnum, IsIn, IsLatitude, IsLongitude, IsOptional, IsString, Length, MaxLength } from 'class-validator';

import { SosHandoffTo } from '../../../generated/prisma/enums.js';

/** POST /trips/:id/sos: where the caller is (the phone's fix), optionally a short note. */
export class SosDto {
  @IsOptional()
  @IsLatitude()
  lat?: number;

  @IsOptional()
  @IsLongitude()
  lng?: number;

  @IsOptional()
  @IsString()
  @Length(1, 300)
  note?: string;
}

/** POST /admin/sos/:id/resolve. */
export class ResolveSosDto {
  @IsIn(['RESOLVED', 'FALSE_ALARM'])
  status!: 'RESOLVED' | 'FALSE_ALARM';

  @IsOptional()
  @IsString()
  @Length(1, 500)
  note?: string;
}

/** POST /admin/sos/:id/handoffs: who the SOS was handed to, and what they said (a reference number…). */
export class SosHandoffDto {
  @IsEnum(SosHandoffTo)
  to!: SosHandoffTo;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MaxLength(300)
  note?: string;
}
