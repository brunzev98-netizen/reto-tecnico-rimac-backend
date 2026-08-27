import { v4 as uuidv4 } from 'uuid';
import { IDynamoRepository } from '../../domain/ports/IDynamoRepository';
import { Persona, CrearPersonaDTO } from '../../domain/entities/Persona';

/**
 * Caso de Uso: Crear un nuevo registro de Persona en la base de datos DynamoDB.
 */
export class CreatePersonaUseCase {
  constructor(private readonly dynamoRepository: IDynamoRepository) {}

  public async execute(dto: CrearPersonaDTO): Promise<Persona> {

    if (!dto || !dto.nombre || dto.nombre.trim() === '') {
      throw new Error('El campo "nombre" es obligatorio');
    }
    if (!dto.especie || dto.especie.trim() === '') {
      throw new Error('El campo "especie" es obligatorio');
    }
    if (!dto.planetaOrigen || dto.planetaOrigen.trim() === '') {
      throw new Error('El campo "planetaOrigen" es obligatorio');
    }

    const nuevaPersona: Persona = {
      id: uuidv4(),
      nombre: dto.nombre.trim(),
      especie: dto.especie.trim(),
      planetaOrigen: dto.planetaOrigen.trim(),
      edad: dto.edad ? Number(dto.edad) : undefined,
      ocupacion: dto.ocupacion ? dto.ocupacion.trim() : 'No especificada',
      estado: dto.estado ? dto.estado.trim() : 'Activo',
      creadoEn: new Date().toISOString()
    };

    return await this.dynamoRepository.crearPersona(nuevaPersona);
  }
}
