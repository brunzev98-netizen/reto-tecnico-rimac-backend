import { RawSwapiPerson } from '../entities/SwapiPersona';

export interface ISwapiRepository {
  getPeople(): Promise<RawSwapiPerson[]>;
  getPersonById(id: string): Promise<RawSwapiPerson>;
}
