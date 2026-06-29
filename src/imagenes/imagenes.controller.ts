import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ImagenesService } from './imagenes.service';
import { CreateImagenDto } from './dto/create-imagen.dto';
import { UpdateImagenDto } from './dto/update-imagen.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('imagenes')
@ApiBearerAuth()
@Controller('imagenes')
export class ImagenesController {
  constructor(private readonly imagenesService: ImagenesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear imagen' })
  create(@Body() createImagenDto: CreateImagenDto) {
    return this.imagenesService.create(createImagenDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar imagenes' })
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
  ) {
    return this.imagenesService.findAll(+page, +limit, search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar imagen por ID' })
  findOne(@Param('id') id: string) {
    return this.imagenesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar imagen' })
  update(@Param('id') id: string, @Body() updateImagenDto: UpdateImagenDto) {
    return this.imagenesService.update(+id, updateImagenDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar imagen' })
  remove(@Param('id') id: string) {
    return this.imagenesService.remove(+id);
  }
}