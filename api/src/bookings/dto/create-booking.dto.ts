import { IsDateString, IsInt } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsDateString()
  startTime: string; // e.g. "2026-12-10T09:00:00Z"

  @IsDateString()
  endTime: string;
}