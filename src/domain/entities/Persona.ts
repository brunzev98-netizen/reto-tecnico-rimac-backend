export interface Persona {
  id: string;
  nombre: string;
  especie: string;
  planetaOrigen: string;
  edad?: number;
  ocupacion?: string;
  estado?: string;
  creadoEn: string;
}

export type CrearPersonaDTO = Omit<Persona, 'id' | 'creadoEn'>;
