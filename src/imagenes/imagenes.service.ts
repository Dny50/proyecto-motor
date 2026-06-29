import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Imagen } from './imagen.entity';
import { CreateImagenDto } from './dto/create-imagen.dto';
import { UpdateImagenDto } from './dto/update-imagen.dto';

@Injectable()
export class ImagenesService {
  constructor(
    @InjectRepository(Imagen)
    private readonly imagenRepository: Repository<Imagen>,
  ) {}

  create(createImagenDto: CreateImagenDto) {
    const imagen = this.imagenRepository.create(createImagenDto);
    return this.imagenRepository.save(imagen);
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const where = search ? { descripcion: ILike(`%${search}%`) } : {};

    const [data, total] = await this.imagenRepository.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return { data, total, page, limit };
  }

  async findOne(id: number) {
    const imagen = await this.imagenRepository.findOneBy({ id });

    if (!imagen) {
      throw new NotFoundException('Imagen no encontrada');
    }

    return imagen;
  }

  async update(id: number, updateImagenDto: UpdateImagenDto) {
    const imagen = await this.findOne(id);
    Object.assign(imagen, updateImagenDto);
    return this.imagenRepository.save(imagen);
  }

  async remove(id: number) {
    const imagen = await this.findOne(id);
    return this.imagenRepository.remove(imagen);
  }
}