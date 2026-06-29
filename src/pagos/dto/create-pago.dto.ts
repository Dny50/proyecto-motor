import { IsDateString, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePagoDto {
  @IsNumber()
  venta_id: number;

  @IsNumber()
  monto: number;

  @IsDateString()
  fecha_pago: Date;

  @IsString()
  @IsNotEmpty()
  metodo: string;
}