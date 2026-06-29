import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('imagenes')
export class Imagen {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  moto_id: number;

  @Column()
  url: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ default: 1 })
  orden: number;
}