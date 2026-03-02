import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class UpdateProductPhotoDto {
  @IsNumber()
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isPrimary?: boolean;
}