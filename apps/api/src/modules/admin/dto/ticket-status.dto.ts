import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

import { TicketStatus } from '../../../generated/prisma/enums.js';

/** PATCH /admin/tickets/:id body. */
export class TicketStatusDto {
  @IsEnum(TicketStatus)
  status: TicketStatus;

  /** A message to the user with the change: kept as the ticket's reply and pushed to them. */
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  message?: string;
}
