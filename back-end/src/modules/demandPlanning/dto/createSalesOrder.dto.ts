// src/demand-planning/dto/create-sales-order.dto.ts

import { IsString, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateSalesOrderDto {
  @IsString()
  @IsNotEmpty()
  Material: string;

  @IsString()
  @IsNotEmpty()
  MaterialCode: string;

  @IsDateString()
  @IsNotEmpty()
  CRDD: string;

  @IsString()
  @IsNotEmpty()
  Plant: string;

  @IsString()
  @IsNotEmpty()
  Customer: string;

  @IsString()
  @IsNotEmpty()
  Geography: string;

  @IsString()
  @IsNotEmpty()
  OrderQty: number;
}
