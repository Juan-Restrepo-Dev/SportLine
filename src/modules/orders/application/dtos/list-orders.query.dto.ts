import { IsOptional, IsString } from 'class-validator';

export class ListOrdersQueryDto {
  @IsOptional()
  @IsString()
  clientId?: string;

  @IsOptional()
  @IsString()
  productId?: string;
}
