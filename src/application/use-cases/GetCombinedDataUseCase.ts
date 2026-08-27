import { ISwapiRepository } from '../../domain/ports/ISwapiRepository';
import { IDynamoRepository } from '../../domain/ports/IDynamoRepository';
import { SwapiMapper } from '../../domain/mappers/SwapiMapper';
import { SwapiPersonaTraducida } from '../../domain/entities/SwapiPersona';
import { Persona } from '../../domain/entities/Persona';

export interface RespuestaCombinada {
  origenSwapi: {
    total: number;
    elementos: SwapiPersonaTraducida[];
  };
  origenBaseDatos: {
    total: number;
    elementos: Persona[];
  };
  fechaConsulta: string;
}

/**
 * Caso de Uso Bonus (Mayor Complejidad de Integración):
 * Une y consolida información obtenida de SWAPI (traducida) y de DynamoDB.
 */
export class GetCombinedDataUseCase {
  constructor(
    private readonly swapiRepository: ISwapiRepository,
    private readonly dynamoRepository: IDynamoRepository
  ) {}

  public async execute(): Promise<RespuestaCombinada> {
    const [rawPeople, personasDb] = await Promise.all([
      this.swapiRepository.getPeople().catch(() => []),
      this.dynamoRepository.obtenerPersonas().catch(() => [])
    ]);

    const swapiTraducidos = SwapiMapper.toSpanishList(rawPeople);

    return {
      origenSwapi: {
        total: swapiTraducidos.length,
        elementos: swapiTraducidos
      },
      origenBaseDatos: {
        total: personasDb.length,
        elementos: personasDb
      },
      fechaConsulta: new Date().toISOString()
    };
  }
}
