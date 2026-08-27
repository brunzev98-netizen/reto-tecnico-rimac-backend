import { Persona } from '../entities/Persona';

export interface IDynamoRepository {
  crearPersona(persona: Persona): Promise<Persona>;
  obtenerPersonas(): Promise<Persona[]>;
  obtenerPersonaPorId(id: string): Promise<Persona | null>;
}
