import { IsString, Length } from 'class-validator';

/** POST /admin/trips/:id/offer: the driver to send the searching trip to by hand. */
export class TripOfferDto {
  @IsString()
  @Length(1, 64)
  driverId: string;
}
