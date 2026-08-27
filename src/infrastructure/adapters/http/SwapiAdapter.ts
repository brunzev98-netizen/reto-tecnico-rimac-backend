import axios from 'axios';
import { ISwapiRepository } from '../../../domain/ports/ISwapiRepository';
import { RawSwapiPerson } from '../../../domain/entities/SwapiPersona';

/**
 * Adaptador de Infraestructura para consumir el API público SWAPI mediante Axios.
 */
export class SwapiAdapter implements ISwapiRepository {
  private readonly baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.SWAPI_BASE_URL || 'https://swapi.py4e.com/api';
  }

  public async getPeople(): Promise<RawSwapiPerson[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/people/`, { timeout: 8000 });
      if (response.data && Array.isArray(response.data.results)) {
        return response.data.results;
      }
      return [];
    } catch (error: any) {
      console.error('Error al consumir SWAPI getPeople:', error.message);
      throw new Error(`Error en la integración con SWAPI: ${error.message}`);
    }
  }

  public async getPersonById(id: string): Promise<RawSwapiPerson> {
    try {
      const response = await axios.get(`${this.baseUrl}/people/${id}/`, { timeout: 8000 });
      if (response.data) {
        return response.data;
      }
      throw new Error(`Personaje con ID ${id} no encontrado en SWAPI`);
    } catch (error: any) {
      console.error(`Error al consumir SWAPI getPersonById (${id}):`, error.message);
      throw new Error(`Error al recuperar personaje ${id} de SWAPI: ${error.message}`);
    }
  }
}
