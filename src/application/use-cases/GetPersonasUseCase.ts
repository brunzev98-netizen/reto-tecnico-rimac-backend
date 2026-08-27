import { IDynamoRepository } from '../../domain/ports/IDynamoRepository';
import { Persona } from '../../domain/entities/Persona';

/**
 * Caso de Uso: Recuperar todos los registros de personas almacenados en DynamoDB.
 */
export class GetPersonasUseCase {
  constructor(private readonly dynamoRepository: IDynamoRepository) {}

  public async execute(): Promise<Persona[]> {
    return await this.dynamoRepository.obtenerPersonas();
  }
}
