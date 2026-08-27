import { ISwapiRepository } from '../../domain/ports/ISwapiRepository';
import { SwapiMapper } from '../../domain/mappers/SwapiMapper';
import { SwapiPersonaTraducida } from '../../domain/entities/SwapiPersona';

/**
 * Caso de Uso: Obtener personas de la API SWAPI traducidas al español.
 */
export class GetSwapiPeopleUseCase {
  constructor(private readonly swapiRepository: ISwapiRepository) {}

  public async execute(id?: string): Promise<SwapiPersonaTraducida | SwapiPersonaTraducida[]> {
    if (id) {
      const rawPerson = await this.swapiRepository.getPersonById(id);
      return SwapiMapper.toSpanish(rawPerson);
    }

    const rawPeople = await this.swapiRepository.getPeople();
    return SwapiMapper.toSpanishList(rawPeople);
  }
}
