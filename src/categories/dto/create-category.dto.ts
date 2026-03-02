import { IsString, IsNotEmpty, IsOptional, IsInt, Min } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'Kategori ismi boş olamaz.' })
  name: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  order?: number = 0; // Eğer gönderilmezse varsayılan 0
}